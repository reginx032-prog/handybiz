const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { randomUUID } = require('node:crypto');
const { publicFiles, privateContent, checkRecipient, withQuestions, chatKnowledge, withChat } = require('./build-site.cjs');
const { companyProfiles, profileForStaff, processes, billPlan, billMetric, scaleInvoice, compareAgent, estimateCost, readCostNumber } = require('../kalkulator.js');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const defaultValue = id => {
  const match = read('kalkulator-kosztow.html').match(new RegExp('<input id="' + id + '"[^>]* value="([^"]+)"'));
  return Number(match[1].replace(',', '.'));
};

function scenario(size = 'small') {
  const tasks = [{ id: 'erp', people: companyProfiles[size].people, minutes: defaultValue('minutes') }];
  const bills = Array.from(billPlan(tasks), ([id, bill]) => ({ id, amount: bill.amount, mode: 'keep' }));
  return { tasks, bills, salary: defaultValue('salary'), days: defaultValue('days'), burden: defaultValue('burden') };
}

test('Progi liczby pracowników i przypisanie przykładów', () => {
  for (const [count, size] of [[1, 'small'], [10, 'small'], [11, 'medium'], [80, 'medium'], [81, 'large'], [100, 'large']]) {
    assert.equal(profileForStaff(count), size);
  }
  for (const [size, profile] of Object.entries(companyProfiles)) {
    assert.equal(profileForStaff(profile.people), size);
  }
});

test('Miesięczna i roczna wartość pracy są przed abonamentami', () => {
  const html = read('kalkulator-kosztow.html');
  const positions = ['labor-month', 'labor-year', 'bill-value'].map(id => html.indexOf('id="' + id + '"'));
  assert.ok(positions[0] > 0 && positions[0] < positions[1] && positions[1] < positions[2]);
  const result = estimateCost(scenario('medium'));
  assert.equal(Math.round(result.value * 100), 841885);
  assert.equal(result.annualValue, 101026.17);
  const large = estimateCost(scenario('large'));
  assert.equal(large.value, 70157.06);
  assert.equal(large.annualValue, 841884.75);
});

test('Zamówienia obejmują CRM i magazyn, bez automatycznej rezygnacji z programów', () => {
  for (const [size, current, hours] of [
    ['small', 1347, 30], ['medium', 3588, 120], ['large', 25500, 1000]
  ]) {
    const result = estimateCost(scenario(size));
    assert.equal(result.before, current);
    assert.equal(result.reduction, 0);
    assert.equal(result.after, current);
    assert.equal(result.hours, hours);
    assert.equal(result.employer, 11225.13);
  }
  const amounts = people => Array.from(billPlan([{ id: 'erp', people }]).values(), entry => entry.amount);
  assert.deepEqual(amounts(3), [507, 840, 0]);
  assert.deepEqual(amounts(4), [676, 920, 0]);
  assert.equal(scaleInvoice({ total: 300, units: 3 }, 5), 500);
});

test('Zadania agenta pomijają programy. Pozostałe zadania mają własne zestawy licencji', () => {
  const ids = Object.values(processes).flat().map(([id]) => id);
  assert.equal(new Set(ids).size, 18);
  const matches = {
    erp: ['crm', 'warehouse'], claims: ['helpdesk'], offers: ['crm'],
    bills: ['documents', 'accounts'], flow: ['documents'], hr: ['hr'],
    payments: ['accounts'], reports: ['projects'], planning: ['projects'],
    stock: ['warehouse'], delivery: ['warehouse'], suppliers: ['warehouse']
  };
  const agents = ['ai', 'calls', 'leads', 'social', 'posts', 'email'];
  for (const id of ids) {
    const expected = agents.includes(id) ? [] : [...matches[id], 'other'];
    assert.deepEqual([...billPlan([{ id, people: 4 }]).keys()], expected, id);
  }
});

test('Kilka zadań agenta sumuje czas i liczy wdrożenie tylko raz', () => {
  const tasks = [{ id: 'ai', people: 3, minutes: 30 }, { id: 'social', people: 2, minutes: 15 }];
  const result = estimateCost({ ...scenario(), tasks });
  assert.equal(result.hours, 40);
  assert.equal(result.value, 2806.28);
  assert.equal(result.annualValue, 33675.39);
  assert.equal(result.before, 0);
  assert.equal(result.after, 0);
  assert.equal(result.reduction, 0);
  assert.equal(compareAgent(result, 3000, 100).benefitAfterCost, 29475.39);
  const two = estimateCost({ ...scenario(), tasks: [{ people: 1, minutes: 5 }, { people: 2, minutes: 5 }] });
  assert.equal(two.value, 350.79);
  assert.equal(two.annualValue, 4209.42);
});

test('Nawet jedno zadanie agenta wyłącza wcześniejsze opłaty, w dowolnej kolejności', () => {
  const mixed = [{ id: 'erp', people: 1, minutes: 90 }, { id: 'social', people: 1, minutes: 5 }];
  const bills = [{ id: 'crm', amount: 507, mode: 'cancel' }, { id: 'other', amount: 100, mode: 'keep' }];
  for (const tasks of [mixed, [...mixed].reverse()]) {
    assert.equal(billPlan(tasks).size, 0);
    const result = estimateCost({ ...scenario(), tasks, bills });
    assert.ok(result.agent);
    assert.equal(result.largest, null);
    assert.equal(result.before + result.after + result.reduction, 0);
    assert.equal(compareAgent(result, 1200, 200).benefits, result.annualValue);
  }
  const restored = estimateCost({ ...scenario(), tasks: mixed.slice(0, 1), bills });
  assert.equal(restored.reduction, 507);
  assert.equal(restored.after, 100);
});

test('Koszt agenta z wdrożeniem względem etatu, osobno od wartości 30 godzin', () => {
  const tasks = [{ id: 'social', people: 3, minutes: 30 }];
  const result = estimateCost({ ...scenario(), tasks });
  const quote = compareAgent(result, 3000, 1200);
  assert.equal(quote.agentMonth, 1450);
  assert.equal(quote.firstYear, 17400);
  assert.equal(quote.jobYear, 134701.56);
  assert.equal(quote.monthlyDifference, 9775.13);
  assert.equal(quote.jobDifference, 117301.56);
  assert.equal(quote.benefitAfterCost, 7856.54);
  assert.equal(compareAgent(result, 3000, 10975.13).monthlyDifference, 0);
  assert.equal(compareAgent(result, 3000, 11975.13).monthlyDifference, -1000);
});

test('Wspólne konta i opłaty stałe liczymy raz, dla użytkowników danego programu', () => {
  const tasks = [
    { id: 'offers', people: 7 }, { id: 'erp', people: 5 }, { id: 'stock', people: 3 },
    { id: 'bills', people: 15 }, { id: 'payments', people: 4 }
  ];
  const plan = billPlan(tasks);
  assert.equal(plan.size, 5);
  assert.deepEqual(plan.get('crm'), { users: 7, amount: 1183, shared: true });
  assert.deepEqual(plan.get('warehouse'), { users: 5, amount: 1000, shared: true });
  assert.equal(plan.get('accounts').amount, 139);
  assert.deepEqual(billPlan(tasks.filter(task => task.id !== 'erp')).get('warehouse'),
    { users: 3, amount: 840, shared: false });
});

test('Oferty i wyceny pokazują koszt CRM bez doliczania go do oszczędności', () => {
  const tasks = [{ id: 'offers', people: 3, minutes: 30 }];
  const bills = [{ id: 'crm', amount: billPlan(tasks).get('crm').amount, mode: 'keep' }];
  const result = estimateCost({ ...scenario(), tasks, bills });
  assert.deepEqual(billMetric(result, 12), { title: 'Koszt abonamentów', amount: 6084, threeYears: 18252 });
  assert.equal(billMetric(result, 1).amount, 507);
  assert.equal(compareAgent(result).benefits, result.annualValue);
  assert.equal(billMetric(estimateCost({ ...scenario(), tasks, bills: [] }), 12), null);
});

test('Po zmianie abonamentu pokazujemy wyłącznie różnicę w kosztach', () => {
  const bills = [{ id: 'crm', amount: 507, mode: 'reduce', newAmount: 319.99 }];
  const result = estimateCost({ ...scenario(), bills });
  assert.deepEqual(billMetric(result, 12), { title: 'Oszczędności na abonamentach', amount: 2244.12 });
  assert.equal(billMetric(result, 1).amount, 187.01);
  bills[0].mode = 'cancel';
  assert.equal(billMetric(estimateCost({ ...scenario(), bills }), 12).amount, 6084);
});

test('Największa pozostała opłata uwzględnia redukcje i pomija wycofane usługi', () => {
  const example = scenario();
  assert.equal(estimateCost(example).largest.id, 'warehouse');
  const warehouse = example.bills.find(bill => bill.id === 'warehouse');
  Object.assign(warehouse, { mode: 'reduce', newAmount: 150 });
  assert.equal(estimateCost(example).largest.id, 'crm');
  assert.equal(estimateCost({ ...example, bills: [] }).largest, null);
});

test('Częściowa obniżka, pominięty program, opłata pozostająca i wycofana', () => {
  const result = estimateCost({
    ...scenario(), tasks: [{ people: 3, minutes: 0 }], bills: [
      { mode: 'unused', amount: 500 }, { mode: 'cancel', amount: 120.01 },
      { mode: 'keep', amount: 70.12 }, { mode: 'reduce', amount: 99.99, newAmount: 80 }
    ]
  });
  assert.equal(result.before, 290.12);
  assert.equal(result.after, 150.12);
  assert.equal(result.reduction, 140);
  const quote = compareAgent(result, 1200, 40);
  assert.equal(quote.benefitAfterCost, 0);
  assert.equal(quote.payback, 12);
});

test('Wdrożenie 3000 zł i bez zmian na fakturach uwzględnia korzyść z pracy 40 osób', () => {
  const result = estimateCost({ ...scenario(), tasks: [{ people: 40, minutes: 30 }], bills: [] });
  const quote = compareAgent(result, 3000);
  assert.equal(quote.benefits, 336753.90);
  assert.equal(quote.firstYear, 3000);
  assert.equal(quote.benefitAfterCost, 333753.90);
  assert.equal(quote.jobLimit, 10975.13);
  assert.equal(quote.jobDifference, 131701.56);
  assert.equal(quote.payback, 1);
});

test('Porównanie z etatem jest oddzielone od opłat za programy i wartości czasu', () => {
  const result = estimateCost(scenario());
  const quote = compareAgent(result, 3000, 10975.13);
  assert.equal(quote.jobDifference, 0);
  assert.equal(quote.workLimit, 1854.72);
  assert.equal(quote.benefits, 25256.54);
  assert.equal(quote.benefitAfterCost, -109445.02);
  assert.equal(quote.payback, null);
  assert.equal(compareAgent(result, 3000, 10975.12).jobDifference, 0.12);
  assert.equal(compareAgent(result, 3000, 10975.14).jobDifference, -0.12);
  assert.equal(compareAgent(result, 200000).jobLimit, 0);
  assert.equal(compareAgent(result, 0).payback, 0);
});

test('Brak odzyskanego czasu i brak obniżki abonamentów', () => {
  const none = compareAgent(estimateCost({ ...scenario(), tasks: [{ people: 3, minutes: 0 }], bills: [] }), 600, 100);
  assert.equal(none.benefitAfterCost, -1800);
  assert.equal(none.workLimit, 0);
  assert.equal(none.payback, null);
});

test('Polskie kwoty, granice zakresu i liczby całkowite', () => {
  const parse = (value, whole = false) => readCostNumber({ value, dataset: { min: whole ? '1' : '0', max: '5000' }, hasAttribute: () => whole });
  assert.equal(parse('1 234,56'), 1234.56);
  assert.equal(parse('0.5'), 0.5);
  assert.equal(parse('0'), 0);
  assert.ok(Number.isNaN(parse('3,5', true)));
  assert.ok(Number.isNaN(parse('0', true)));
  for (const bad of ['-1', '1.2.3', '3e5', '5001', '', '1 2', '5,444']) assert.ok(Number.isNaN(parse(bad)));
});

test('Tematy szybkiego kontaktu odpowiadają opcjom formularza na stronie głównej', () => {
  const html = read('index.html');
  const dialog = html.match(/<dialog [^>]*id="talk-dialog"[^>]*>([^]*?)<\/dialog>/)[1];
  const topics = html.match(/<select [^>]*id="topic"[^>]*>([^]*?)<\/select>/)[1];
  const choices = [...dialog.matchAll(/<input type="radio" name="interest" value="([^"]+)"([^>]*)>/g)];
  assert.equal(choices.length, 8);
  assert.ok(!choices.some(([, , attrs]) => attrs.includes('checked')));
  assert.ok(choices.some(([, , attrs]) => attrs.includes('required')));
  assert.ok(!topics.includes('value="nie-wiem"'));
  assert.equal(new Set(choices.map(([, value]) => value)).size, choices.length);
  for (const [, value] of choices) assert.ok(topics.includes('value="' + value + '"'), value);
});

test('Trzy formularze kierują zgłoszenia prosto do tego samego odbiorcy Web3Forms', () => {
  const endpoint = 'https://api.web3forms.com/submit';
  const client = read('inquiry-submit.js');
  const csp = require('../vercel.json').headers[0].headers.find(h => h.key === 'Content-Security-Policy').value;
  assert.ok(csp.includes('form-action ' + endpoint + ';'));
  assert.ok(csp.includes("connect-src 'self' " + endpoint + ';'));
  assert.ok(csp.includes("script-src 'self';"));
  assert.ok(csp.includes("frame-src 'none';"));
  assert.ok(csp.includes("require-trusted-types-for 'script'"));
  assert.ok(client.includes('if (form.elements.botcheck.checked) return;'));
  assert.ok(client.includes('fetch(form.action,') && !client.includes('/api/form-config'));
  for (const name of ['index.html', 'kontakt.html', 'bezplatna-konsultacja.html']) {
    const html = read(name);
    assert.ok(!checkRecipient(name, html).includes('name="access_key"'));
    assert.match(html, /<input type="checkbox" name="botcheck" style="display:none;">/, name);
    assert.doesNotMatch(html, /data-sitekey|<button[^>]+type="submit"[^>]* disabled>/i, name);
    assert.throws(() => checkRecipient(name, html.replace(endpoint, '/other')), /recipient/);
    assert.throws(() => checkRecipient(name, html.replace('name="access_key"', 'name="other"')), /recipient/);
  }
});

test('Menu, kotwice, formularze i pliki publiczne', () => {
  const files = publicFiles();
  const menu = read('partials/offer-menu.html').trim().replace(/\s+/g, ' ');
  const footer = read('partials/footer.html').trim();
  let forms = 0;
  for (const file of files) {
    assert.doesNotMatch(file, /^(?:output|tools|api|\.)|\.env|\.(?:key|pem|pfx)$/i);
    if (!file.endsWith('.html')) continue;
    const html = read(file);
    assert.ok(html.replace(/\s+/g, ' ').includes(menu), 'Synchronizacja menu w ' + file);
    assert.ok(html.replace('href="blog.html" aria-current="page"', 'href="blog.html"').includes(footer), 'Stopka w ' + file);
    assert.doesNotMatch(html, /<a\b[^>]*\bhref=["']#["']/i, file);
    const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), match => match[1]);
    assert.equal(ids.length, new Set(ids).size, file);
    for (const [, page, id] of html.matchAll(/href="([\w-]+\.html)?#([\w-]+)"/g)) {
      assert.ok((page ? read(page) : html).includes('id="' + id + '"'), file + ' #' + id);
    }
    if (html.includes('data-inquiry-form')) {
      assert.ok(html.includes('action="https://api.web3forms.com/submit"') && html.includes('inquiry-submit.js'));
      forms++;
    }
  }
  assert.equal(forms, 3);
});

test('Adresy w mapie witryny, danych strukturalnych i indeksie tekstowym są spójne', () => {
  const index = read('llms.txt');
  const pages = Array.from(read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);
  assert.ok(read('robots.txt').includes('Sitemap: https://www.handybiz.pl/sitemap.xml'));
  for (const url of pages) {
    const file = new URL(url).pathname.slice(1) || 'index.html';
    const html = read(file);
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([^]*?)<\/script>/)[1])['@graph'];
    assert.ok(index.includes('](' + url + ')'), file);
    const page = graph.find(node => node['@id'] === url + '#webpage');
    assert.ok(html.includes('property="og:image" content="' + page.image + '"'));
    assert.ok(html.includes('name="twitter:image" content="' + page.image + '"'));
    if (file !== 'index.html') {
      const trail = graph.find(node => node['@id'] === page.breadcrumb['@id']);
      assert.deepEqual(trail.itemListElement.map(item => item.item), ['https://www.handybiz.pl/', url]);
    }
    const blog = graph.find(node => node['@type'] === 'Blog');
    for (const post of blog?.blogPost || []) {
      assert.ok(html.includes('id="' + new URL(post.url).hash.slice(1) + '"'), post.url);
      assert.ok(post.description && html.includes('class="post-excerpt">' + post.description + '</p>'));
      const card = '<a class="journal-story" href="' + new URL(post.url).hash + '">';
      if (html.includes(card)) {
        const imagePath = new URL(post.image).pathname.slice(1);
        assert.ok(html.split(card)[1].split('</a>')[0].includes('src="' + imagePath + '"'));
        assert.ok(fs.existsSync(path.join(root, imagePath)));
      }
    }
  }
});

test('Pliki pomocnicze i konfiguracja nie zawierają prywatnych danych', () => {
  const files = ['vercel.json', 'README.md', 'partials/offer-menu.html', 'partials/footer.html', 'partials/chat.html',
    'tools/preview.cjs', 'tools/sync-footer.cjs', 'tools/sync-offer-menu.cjs', 'tools/check-site.cjs'];
  for (const file of files) {
    const source = read(file);
    assert.ok(!privateContent.some(pattern => pattern.test(source)), file);
  }
  assert.ok(privateContent.some(pattern => pattern.test(randomUUID())));
});

test('Zmiana identyfikatora lub dodatkowy klucz zatrzymuje publikację', () => {
  const name = 'kontakt.html';
  const page = read(name);
  const other = randomUUID();
  const replaced = page.replace(/name="access_key" value="[^"]+"/, 'name="access_key" value="' + other + '"');
  assert.throws(() => checkRecipient(name, replaced), /recipient/);
  const duplicate = page.replace('</form>', '<input type="hidden" name="access_key" value="' + other + '"></form>');
  assert.throws(() => checkRecipient(name, duplicate), /recipient/);
  const text = checkRecipient(name, page + other);
  assert.ok(privateContent.some(pattern => pattern.test(text)));
});

test('Strony mają jeden główny obszar, lokalne fonty i opisane ikony kroków', () => {
  for (const page of fs.readdirSync(root).filter(name => name.endsWith('.html'))) {
    const html = read(page);
    assert.equal((html.match(/<main\b/g) || []).length, 1, page);
    assert.equal((html.match(/<\/main>/g) || []).length, 1, page);
    assert.ok(!html.includes('fonts.googleapis.com'), page);
    assert.equal((html.match(/as="font" type="font\/woff2" crossorigin/g) || []).length, 2, page);
    assert.ok(!/<h2\b[^>]*>[^<]*\S<br>\S/.test(html), page);
  }
  assert.equal((read('index.html').match(/class="step-num" role="img"/g) || []).length, 4);
});

test('Odpowiedzi w danych strukturalnych wynikają z widocznych pytań', () => {
  for (const file of fs.readdirSync(root).filter(name => name.endsWith('.html'))) {
    const html = read(file);
    const faq = html.match(/<section\b[^>]*\bid="faq"[^>]*>([^]*?)<\/section>/)?.[1];
    if (!faq) continue;
    const graph = JSON.parse(withQuestions(html).match(/<script type="application\/ld\+json">([^]*?)<\/script>/)[1])['@graph'];
    const questions = graph.find(node => node['@id'].endsWith('#webpage')).hasPart;
    const titles = Array.from(faq.matchAll(/<summary>([^<]+)<\/summary>/g), m => m[1].trim());
    assert.deepEqual(questions.map(q => q.name), titles, file);
    assert.ok(questions.every(q => q.acceptedAnswer.text && !q.acceptedAnswer.text.includes('<')), file);
  }
});

test('Podstrony formularzy nie zawierają czatu ani odwołań do jego zasobów', () => {
  const chat = read('partials/chat.html');
  assert.ok(read('.vercelignore').includes('!/partials/chat.html'));
  for (const page of ['kontakt.html', 'bezplatna-konsultacja.html']) {
    const source = read(page);
    assert.equal(withChat(page, source, chat), source);
  }
  for (const page of ['index.html', 'oferta-agenci-ai.html']) {
    assert.match(withChat(page, read(page), chat), /id="hb-chat-launch"/);
  }
});

test('Asystent odtwarza opublikowane odpowiedzi i odsyła do właściwych sekcji', async () => {
  const { createAssistant } = await import('../chat-answers.js');
  const entries = chatKnowledge(publicFiles());
  const reply = createAssistant(entries);
  assert.ok(entries.length >= 90);
  for (const entry of entries) {
    const [page, anchor] = entry.url.split('#');
    assert.ok(read(page).includes('id="' + anchor + '"'), entry.url);
    assert.doesNotMatch(entry.text, /[<>]/);
    const context = page === 'oferta-automatyzacja.html' ? 'systems' : page === 'oferta-aplikacje.html' ? 'apps' : undefined;
    const result = reply(entry.title, context);
    assert.equal(result.text, entry.text, entry.title);
    assert.equal(result.url, entry.url, entry.title);
  }
});

test('Asystent rozpoznaje tematy formularza, dopytania i brak danych w ofercie', async () => {
  const { createAssistant } = await import('../chat-answers.js');
  const entries = chatKnowledge(publicFiles());
  const reply = createAssistant(entries);
  const form = read('kontakt.html');
  for (const title of reply('Oferta').options) {
    const result = reply(title);
    assert.ok(form.includes('<option value="' + result.topic + '">'), title);
    for (const option of result.options) assert.ok(!reply(option, result.key).handoff, option);
  }
  assert.equal(reply('Sklep B2B').topic, 'sklep');
  assert.equal(reply('A ile to kosztuje?', 'shop').text, reply('Ile kosztuje sklep?').text);
  assert.match(reply('Agent telefoniczny w weekend').url, /#agent-tomasz$/);
  assert.match(reply('Czy aplikacja działa bez internetu?').text, /poza zasięgiem/);
  assert.match(createAssistant(entries, true)('How much does an AI agent cost?').text, /quote/);
  for (const q of ['Pogoda', 'Ile kosztuje pizza?', 'Gwarancja na ERP', 'Czy zrobicie stronę na jutro?', '<div>AI</div>']) {
    const result = reply(q, 'ai');
    assert.equal(result.handoff, true, q);
    assert.match(result.text, /spotkaniu online/);
  }
});

test('Asystent obsługuje uproszczoną pisownię, literówki i pytania bez wskazanej usługi', async () => {
  const { createAssistant } = await import('../chat-answers.js');
  const entries = chatKnowledge(publicFiles());
  const ask = createAssistant(entries);
  const simple = value => value.toLowerCase().replaceAll('ł', 'l').normalize('NFD').replace(/\p{M}/gu, '');
  for (const { title } of entries) assert.deepEqual(ask(simple(title)), ask(title), title);
  for (const prompt of ['Czy to już działa?', 'Kiedy możemy się spotkać?', 'Czy to się zwróci?', 'Jak wygląda współpraca?']) {
    assert.deepEqual(ask(simple(prompt)), ask(prompt));
    assert.notEqual(ask(prompt).state.intent, 'unknown');
  }
  const vague = ask('Czy to już działa?');
  assert.equal(vague.state.intent, 'subject');
  assert.match(vague.text, /hello@handybiz\.pl/);
  for (const option of vague.options) assert.ok(ask(option, vague.state).url, option);
  assert.equal(ask('formualrz').state.intent, 'form');
  assert.equal(ask('Kiedy najbliższa konsutlacja?').state.intent, 'date');
  assert.equal(ask('Z jakiego źródła pochodzą te dane?').state.intent, 'source');
  assert.match(ask('Administrator danych').url, /#administrator$/);
});

test('Czat rozróżnia cennik, wycenę i opłacalność oraz pamięta ostatni temat', async () => {
  const { createAssistant } = await import('../chat-answers.js');
  const ask = createAssistant(chatKnowledge(publicFiles()));
  const list = ask('Macie cennik na waszej stronie?');
  assert.equal(list.state.intent, 'quotes');
  assert.match(list.text, /indywidualną wycenę/);
  const url = 'kalkulator-kosztow.html#kalkulator';
  for (const item of list.options) {
    const quote = ask(item, list.state);
    assert.equal(quote.state.intent, 'price', item);
    assert.equal(quote.calculator.url, url);
    assert.ok(!ask('A pozostałe usługi?', quote.state).options.includes(item));
  }
  const savings = ask('Czy automatyzacja jest opłacalna?');
  assert.equal(savings.url, url);
  assert.match(savings.text, /12 miesięcy/);
  for (const option of savings.options) assert.equal(ask(option, savings.state).url, url);
  const booking = ask('W jakim terminie możemy się spotkać?');
  assert.match(booking.text, /poniedziałku/);
  assert.match(ask('Jak to przebiega?', booking.state).text, /online/);
  const form = ask('Formularz kontaktowy');
  assert.match(ask('Gdzie go znajdę?', form.state).text, /pod polem/);
});

test('Pytania o branże i terminy prowadzą do właściwych miejsc na stronie', async () => {
  const { createAssistant } = await import('../chat-answers.js');
  const ask = createAssistant(chatKnowledge(publicFiles()));
  for (const q of ['Z jakimi firmami pracujecie?', 'Jakie branze wspieracie?', 'Czy obsługujecie restauracje?']) {
    assert.match(ask(q).text, /Nie mamy ograniczeń branżowych/);
  }
  const target = 'bezplatna-konsultacja.html#consultation-form';
  assert.ok(read('bezplatna-konsultacja.html').includes('id="consultation-form"'));
  for (const q of ['Kiedy macie wolny czas?', 'Jak mozna sie spotkac?', 'Chcę umówić rozmowę']) {
    assert.equal(ask(q).url, target);
    assert.equal(ask('Daj link', ask(q).state).url, target);
  }
  assert.match(ask('Czy agent może umówić wizytę?').url, /#agent-tomasz$/);
});

test('Asystent kończy rozmowę bez kolejnych zachęt, a po nowym pytaniu wraca do oferty', async () => {
  const { createAssistant } = await import('../chat-answers.js');
  const ask = createAssistant(chatKnowledge(publicFiles()));
  for (const greeting of ['Halo', 'HALO?!', 'halooo']) {
    assert.equal(ask(greeting).text, 'Halo, dzień dobry! W czym możemy pomóc?');
  }
  const end = ask('Nie, dziękuję za pomoc');
  assert.ok(end.quiet);
  assert.deepEqual(end.options, []);
  assert.match(end.text, /hello@handybiz\.pl/);
  assert.notEqual(ask('STOP', end.state).text, end.text);
  assert.equal(ask('CRM', end.state).key, 'systems');
  assert.equal(ask('???').state.intent, 'clarify');
  assert.notEqual(ask('Nie wiem, od czego zacząć').state.intent, 'end');
});

test('Krótkie dopytania rozwijają temat, a odmowa nie uruchamia sprzedaży', async () => {
  const { createAssistant } = await import('../chat-answers.js');
  const ask = createAssistant(chatKnowledge(publicFiles()));
  let state = ask('Dzień dobry').state;
  const distinct = new Set();
  for (const prompt of ['Czemu?', 'Dlaczego?', 'Po co?', 'Nie łapię', 'Prościej']) {
    const reply = ask(prompt, state);
    assert.ok(!reply.handoff && !reply.calculator);
    assert.ok(!distinct.has(reply.text), prompt);
    distinct.add(reply.text);
    state = reply.state;
  }
  for (const prompt of ['Nie będę nic wybierać', 'Mogę nie chcieć', 'Odczep się', 'Nie kumasz, że nie chcę?']) {
    const reply = ask(prompt, state);
    assert.ok(reply.quiet && !reply.handoff && !reply.url && !reply.calculator);
    assert.deepEqual(reply.options, []);
    assert.equal(ask('Sklep B2B', reply.state).key, 'shop');
  }
  assert.equal(ask('Wciąż piszesz to samo').state.intent, 'feedback');
  assert.equal(ask('Jak to nie odnajdujesz?').state.intent, 'limits');
  assert.equal(ask('Nie wiem, o co tu chodzi', state).quiet, true);
});

test('Luźne powitania i doprecyzowania nie przesłaniają właściwego pytania', async () => {
  const { createAssistant } = await import('../chat-answers.js');
  const ask = createAssistant(chatKnowledge(publicFiles()));
  for (const word of ['Elo!', 'Yo', 'hejka', 'Siemanko', 'Dzień dobry']) {
    const hello = ask(word);
    assert.equal(hello.state.intent, 'hello');
    assert.notEqual(ask(word, hello.state).text, hello.text);
    assert.equal(ask(word + ', jaki koszt aplikacji?').key, 'apps');
  }
  assert.equal(ask('Chcę tylko się przywitać').state.intent, 'hello');
  assert.equal(ask('Pytam, po co są agenci AI').state.intent, 'benefit');
  const selection = ask('Czemu muszę klikać?');
  assert.match(selection.text, /Nie musisz/);
  assert.ok(selection.quiet && !selection.calculator);
  const purpose = ask('A dlaczego?', ask('Czemu?').state);
  const next = ask('Pytam, po co?', purpose.state);
  assert.notEqual(next.text, purpose.text);
  assert.equal(ask('O agenta', next.state).state.intent, 'benefit');
});

test('Odpowiedź o celu zależy od poprzedniego kroku rozmowy', async () => {
  const { createAssistant } = await import('../chat-answers.js');
  const ask = createAssistant(chatKnowledge(publicFiles()));
  const missing = ask('Chyba nie znajdę tutaj odpowiedzi');
  const contact = ask('Poproszę', missing.state);
  assert.ok(contact.handoff);
  assert.match(contact.text, /hello@handybiz\.pl/);
  const unsure = ask('Nie wiem jeszcze', contact.state);
  assert.ok(!unsure.calculator && unsure.quiet);
  const reason = ask('Czemu mi to podajesz?', unsure.state);
  assert.match(reason.text, /kontakt/);
  assert.ok(reason.quiet && !reason.calculator && !reason.handoff);
  const estimate = ask('Czy warto to wdrożyć?');
  const compare = ask('Dlaczego mam to sprawdzić?', estimate.state);
  assert.match(compare.text, /opłacać/);
  assert.ok(!compare.url && !compare.calculator && compare.quiet);
  assert.match(ask('Przecież nie wiesz', compare.state).text, /kosztów/);
  assert.equal(ask('Nie znasz odpowiedzi').state.intent, 'limits');
  assert.equal(ask('To sobie tłumacz').state.intent, 'idle');
});

test('Propozycje dla zespołu prowadzą do zadań, żarty nie uruchamiają wyceny', async () => {
  const { createAssistant } = await import('../chat-answers.js');
  const ask = createAssistant(chatKnowledge(publicFiles()));
  const start = ask('Dobra, zacznijmy');
  assert.equal(start.state.intent, 'task');
  const idea = ask('Podpowiedz mi coś', start.state);
  assert.equal(idea.state.intent, 'suggestion');
  const team = ask('Nasi pracownicy', idea.state);
  assert.equal(team.state.intent, 'team');
  for (const reply of [start, idea, team]) {
    for (const option of reply.options) assert.notEqual(ask(option, reply.state).state.intent, 'unknown', option);
  }
  const joke = ask('Żartowałam', team.state);
  const laugh = ask('Pośmiejmy się', joke.state);
  assert.equal(joke.state.intent, 'joke');
  assert.equal(laugh.state.intent, 'laugh');
  assert.ok(laugh.quiet && !laugh.handoff && !laugh.calculator);
  assert.equal(ask('Chcę ich zwolnić', laugh.state).state.intent, 'staffing');
  assert.equal(ask('Czy zastąpić pracowników?', team.state).state.intent, 'staffing');
  assert.equal(ask('CRM', joke.state).key, 'systems');
});

test('Asystent pokazuje zastosowanie agenta i rozróżnia zadania w kolejnych pytaniach', async () => {
  const { createAssistant } = await import('../chat-answers.js');
  const ask = createAssistant(chatKnowledge(publicFiles()));
  for (const prompt of ['Po co nam agenci?', 'Do czego sa te agenty?', 'Co mi da agent AI?']) {
    const benefit = ask(prompt);
    assert.equal(benefit.state.intent, 'benefit');
    assert.match(benefit.text, /więcej czasu/);
    const call = ask('Chodzi o telefony', benefit.state);
    assert.match(call.url, /#agent-tomasz$/);
    const weekend = ask('W weekend?', call.state);
    const sms = ask('SMS?', weekend.state);
    assert.match(sms.text, /SMS/);
    assert.notEqual(sms.text, weekend.text);
    assert.equal(ask('Ile?', sms.state).state.intent, 'price');
    const mail = ask('Raczej maile', benefit.state);
    assert.match(mail.url, /#agent-ewa$/);
    assert.match(ask('Mogę zatwierdzać?', mail.state).text, /wersje robocze/);
    assert.equal(ask('Zamówienia', mail.state).key, 'systems');
  }
});

test('Niepewność, zgłoszenia i sprawy prywatne mają osobne ścieżki', async () => {
  const { createAssistant } = await import('../chat-answers.js');
  const ask = createAssistant(chatKnowledge(publicFiles()));
  const unsure = ask('Jeszcze nie wiem', ask('Cześć').state);
  assert.match(unsure.text, /system dopasowany/);
  assert.equal(unsure.calculator.url, 'kalkulator-kosztow.html#kalkulator');
  assert.ok(!ask('Nie wiem', unsure.state).calculator);
  for (const prompt of ['Bez działalności', 'Jestem osobą prywatną', 'Nie prowadzę firmy']) {
    const reply = ask(prompt, unsure.state);
    assert.match(reply.text, /B2B/);
    assert.match(reply.text, /hello@handybiz\.pl/);
    assert.ok(reply.quiet && !reply.calculator);
  }
  const issue = ask('Chciałabym coś zgłosić');
  assert.equal(issue.state.intent, 'report');
  assert.match(ask('Nic takiego', issue.state).text, /Streszczam/);
  assert.equal(ask('Błąd na stronie', issue.state).handoff, true);
  const copy = ask('Czy coś kopiujecie?');
  assert.equal(copy.state.intent, 'copy');
  assert.match(ask('Ten czat', copy.state).text, /Nie zapisujemy/);
  assert.equal(ask('Dane', copy.state).key, 'privacy');
  assert.equal(ask('Wygląd stron', copy.state).key, 'web');
  for (const reply of [unsure, issue, copy, ask('Sprzedaż'), ask('O co mogę zapytać?')]) {
    for (const option of reply.options) assert.notEqual(ask(option, reply.state).state.intent, 'unknown', option);
  }
});

test('Reguły publikacji przekierowują duplikat strony i rozróżniają wersje plików', () => {
  const { headers, redirects } = require('../vercel.json');
  assert.deepEqual(redirects.find(rule => rule.source === '/index.html'),
    { source: '/index.html', destination: '/', permanent: true });
  const matches = url => headers.filter(rule => new RegExp('^' + rule.source + '$').test(url))
    .flatMap(rule => rule.headers).filter(header => header.key === 'Cache-Control');
  for (const file of ['home.012345abcdef.css', 'assets/fonts/inter.012345abcdef.woff2',
    'assets/responsive/mark-144.012345abcdef.webp']) {
    const policy = matches('/' + file);
    assert.equal(policy.length, 1);
    assert.match(policy[0].value, /immutable/);
  }
  assert.equal(matches('/').length, 0);
  assert.doesNotMatch(matches('/og-image.png')[0].value, /immutable/);
});
