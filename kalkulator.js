'use strict';

const companyProfiles = {
  small: { people: 3 },
  medium: { people: 12 },
  large: { people: 100 }
};

function profileForStaff(staff) {
  if (staff <= 10) return 'small';
  return staff <= 80 ? 'medium' : 'large';
}

const subscriptions = [
  { id: 'crm', name: 'System CRM do obsługi sprzedaży', seat: 169, tasks: ['erp', 'offers'] },
  { id: 'helpdesk', name: 'System obsługi zapytań i reklamacji', seat: 119, tasks: ['claims'] },
  { id: 'documents', name: 'Elektroniczny obieg dokumentów', seat: 9, tasks: ['flow', 'bills'] },
  { id: 'accounts', name: 'Program księgowy', fixed: 139, tasks: ['bills', 'payments'] },
  { id: 'warehouse', name: 'Program magazynowy', fixed: 600, seat: 80, tasks: ['erp', 'stock', 'delivery', 'suppliers'] },
  { id: 'hr', name: 'Program do ewidencji czasu pracy i urlopów', fixed: 199, tasks: ['hr'] },
  { id: 'projects', name: 'Planowanie pracy i raportowanie', seat: 29, tasks: ['reports', 'planning'] },
  { id: 'other', name: 'Inne aplikacje', fixed: 0 }
];

// Jeśli te same osoby używają programu przy kilku zadaniach, wystarczy im jeden komplet kont.
function billPlan(tasks) {
  const plan = new Map();
  if (usesAgent(tasks)) return plan;
  for (const item of subscriptions) {
    const matching = item.tasks ? tasks.filter(task => item.tasks.includes(task.id)) : [];
    if (item.tasks && !matching.length) continue;
    const users = item.seat ? Math.max(...matching.map(task => task.people)) : 0;
    const amount = (item.fixed || 0) + (item.seat || 0) * users;
    plan.set(item.id, { users, amount, shared: matching.length > 1 });
  }
  return plan;
}

// Kwotę podaną z faktury przeliczamy od pierwotnej liczby kont, bez kolejnych zaokrągleń.
function scaleInvoice(invoice, units) {
  return Math.round(cents(invoice.total) * units / invoice.units) / 100;
}

const processes = {
  'Sprzedaż i obsługa klienta': [
    ['erp', 'Zamówienia w kilku systemach', 'erp', 'Połącz zamówienia ze sprzedażą i magazynem. Pracownik wpisze dane raz, a system uzupełni dokumenty i zaktualizuje stany.'],
    ['ai', 'Odpowiedzi na pytania klientów', 'agent', 'Agent wyszuka odpowiedź w ofercie i przygotuje wiadomość. Nietypowe pytania przekaże pracownikowi.'],
    ['calls', 'Telefony i umawianie wizyt', 'agent', 'Agent sprawdzi wolne terminy, zapisze wizytę w kalendarzu i wyśle klientowi potwierdzenie SMS.'],
    ['offers', 'Oferty i wyceny', 'flow', 'Połącz cennik z formularzem zapytania. System przygotuje ofertę do zatwierdzenia i zapisze ją przy kliencie.'],
    ['leads', 'Kontakt po wysłaniu oferty', 'agent', 'Agent sprawdzi, które oferty czekają na odpowiedź, i przygotuje wiadomość przypominającą o ustaleniach.'],
    ['claims', 'Zwroty i reklamacje', 'erp', 'Zbierz zgłoszenia, zdjęcia i historię zamówienia w jednej sprawie. System przypisze osobę odpowiedzialną i przypomni o terminie.']
  ],
  'Finanse i administracja': [
    ['flow', 'Przepisywanie dokumentów', 'flow', 'Połącz skrzynkę z systemem firmowym. Dane z dokumentów trafią do właściwych pól, a zespół sprawdzi rozbieżności.'],
    ['bills', 'Sprawdzanie faktur', 'flow', 'Porównaj dane z faktury z zamówieniem i potwierdzeniem dostawy. Pracownik otrzyma listę różnic do sprawdzenia.'],
    ['payments', 'Kontrola terminów płatności', 'flow', 'Połącz rozrachunki z fakturami. System wskaże zaległości i przygotuje przypomnienia do akceptacji.'],
    ['reports', 'Raporty i zestawienia', 'flow', 'Zamiast łączyć arkusze ręcznie, pobieraj dane ze sprzedaży i magazynu do jednego raportu na ustaloną godzinę.'],
    ['email', 'Sortowanie poczty firmowej', 'agent', 'Agent odróżni zapytania ofertowe od faktur i zgłoszeń serwisowych, a następnie przekaże je odpowiednim osobom.'],
    ['hr', 'Wnioski urlopowe i grafiki', 'erp', 'Połącz grafik z wnioskami urlopowymi. Przełożony sprawdzi obsadę w tym samym miejscu, w którym zatwierdza wniosek.']
  ],
  'Magazyn i produkcja': [
    ['stock', 'Kontrola stanów magazynowych', 'erp', 'Powiąż rezerwacje ze stanem magazynu. System wskaże braki przed przyjęciem kolejnego zamówienia.'],
    ['delivery', 'Wysyłki i listy przewozowe', 'flow', 'Przenieś adresy z zamówień do systemu kuriera. Po nadaniu paczki numer przesyłki trafi do klienta.'],
    ['suppliers', 'Zamówienia u dostawców', 'erp', 'System porówna zapasy z otwartymi zamówieniami i przygotuje propozycję zakupu do akceptacji.'],
    ['planning', 'Planowanie zleceń i produkcji', 'erp', 'Zestaw dostępność materiałów i obciążenie stanowisk. Planista zobaczy, które zlecenia wymagają zmiany terminu.']
  ],
  'Marketing': [
    ['social', 'Komentarze i wiadomości', 'agent', 'Agent przygotuje odpowiedzi w stylu Twojej marki i przekaże zapytania o wycenę do działu sprzedaży.'],
    ['posts', 'Posty i opisy produktów', 'agent', 'Agent wykorzysta materiały firmy do przygotowania opisów oraz postów, które zespół sprawdzi przed publikacją.']
  ]
};

const agentTasks = new Set(Object.values(processes).flat()
  .filter(([, , type]) => type === 'agent')
  .map(([id]) => id));

function usesAgent(tasks) {
  return tasks.some(task => agentTasks.has(task.id));
}

const solutions = {
  erp: ['Własny system ERP i CRM', 'oferta-automatyzacja.html'],
  flow: ['Automatyzacja pracy', 'oferta-automatyzacja.html'],
  agent: ['Agent AI dla Twojej firmy', 'oferta-agenci-ai.html']
};

const systemOffers = {
  crm: 'W HANDYBIZ stworzymy CRM do wycen, ofert i zamówień. Dodasz kolejnych handlowców bez dopłat za konta.',
  accounts: 'W HANDYBIZ połączymy faktury i płatności z Twoją księgowością. Sprawdzimy, które płatne dodatki możesz zastąpić własnym modułem.',
  warehouse: 'W HANDYBIZ zbudujemy system do obsługi stanów, zamówień i wysyłek. Dodasz nowe stanowiska bez dopłat za licencje.',
  hr: 'W HANDYBIZ połączymy grafiki, urlopy i ewidencję czasu pracy w jednym panelu. Nowi pracownicy dostaną dostęp bez dopłat za konta.',
  helpdesk: 'W HANDYBIZ zbudujemy panel reklamacji z historią zamówień i terminami odpowiedzi. Włączysz do obsługi cały zespół bez opłat za kolejne konta.',
  documents: 'W HANDYBIZ stworzymy obieg dokumentów według zasad Twojej firmy. Każda osoba, która zatwierdza dokumenty, zyska dostęp bez dodatkowej licencji.',
  projects: 'W HANDYBIZ połączymy planowanie zleceń i raporty w jednym systemie. Udostępnisz go całemu zespołowi bez dopłat za konta.',
  other: 'W HANDYBIZ sprawdzimy, które aplikacje możemy zastąpić jednym systemem z funkcjami, z których korzysta Twój zespół.'
};

const cents = value => Math.round(value * 100);

// Wynik ekonomiczny i porównanie z etatem to alternatywne scenariusze.
function compareAgent(result, setup = 0, running = 0) {
  const firstYear = cents(setup) + 12 * cents(running);
  const job = cents(result.employer) * 12;
  const benefits = cents(result.annualValue) + 12 * cents(result.reduction);
  const annualMargin = benefits - 12 * cents(running);
  const threshold = annual => Math.max(0, Math.ceil((annual - cents(setup)) / 12)) / 100;
  return {
    firstYear: firstYear / 100,
    jobYear: job / 100,
    agentMonth: Math.round(firstYear / 12) / 100,
    monthlyDifference: Math.sign(job - firstYear) * Math.round(Math.abs(job - firstYear) / 12) / 100,
    benefits: benefits / 100,
    benefitAfterCost: (benefits - firstYear) / 100,
    jobDifference: (job - firstYear) / 100,
    jobLimit: threshold(job),
    workLimit: threshold(cents(result.annualValue)),
    payback: annualMargin > 0 ? Math.ceil(12 * cents(setup) / annualMargin) : null
  };
}

function dailyMinutes(tasks) {
  return tasks.reduce((total, task) => total + task.people * task.minutes, 0);
}

// Sumujemy minuty przed zaokrągleniem każdej kwoty do groszy.
function workValue(employer, minutes, months = 1) {
  return Math.round(cents(employer) * minutes / (480 / months)) / 100;
}

function estimateCost({ tasks, days, salary, burden, bills }) {
  let before = 0;
  let after = 0;
  let largest = null;
  const agent = usesAgent(tasks);
  for (const bill of agent ? [] : bills) {
    if (bill.mode === 'unused') continue;
    before += cents(bill.amount);
    if (bill.mode === 'cancel') continue;
    const remaining = cents(bill.mode === 'reduce' ? bill.newAmount : bill.amount);
    after += remaining;
    if (remaining > (largest?.cents ?? 0)) largest = { id: bill.id, name: bill.name, cents: remaining };
  }
  const employerCents = Math.round(cents(salary) * (10000 + cents(burden)) / 10000);
  const employer = employerCents / 100;
  const rate = employer / (days * 8);
  const minutes = dailyMinutes(tasks);
  const hours = minutes * days / 60;
  const result = {
    before: before / 100, after: after / 100, reduction: (before - after) / 100,
    largest: largest && { id: largest.id, name: largest.name, monthly: largest.cents / 100 },
    hours, rate, employer, agent,
    value: workValue(employer, minutes), annualValue: workValue(employer, minutes, 12)
  };
  return result;
}

function billMetric({ before, reduction }, months) {
  if (!before) return null;
  if (reduction > 0) {
    return { title: 'Oszczędności na abonamentach', amount: cents(reduction) * months / 100 };
  }
  return {
    title: 'Koszt abonamentów',
    amount: cents(before) * months / 100,
    threeYears: cents(before) * 36 / 100
  };
}

function readCostNumber(input) {
  const raw = input.value.trim();
  if (!/^(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:[.,]\d{1,2})?$/.test(raw)) return NaN;
  const value = raw.replace(/[ \u00a0\u202f]/g, '');
  if (input.hasAttribute('data-whole') && /[.,]/.test(value)) return NaN;
  const parsed = Number(value.replace(',', '.'));
  return parsed >= Number(input.dataset.min || 0) && parsed <= Number(input.dataset.max) ? parsed : NaN;
}

function initCalculator() {
  const byId = id => document.getElementById(id);
  const fields = byId('cost-fields');
  const selection = name => fields.querySelector('input[name="' + name + '"]:checked').value;
  const currency = new Intl.NumberFormat('pl-PL', {
    style: 'currency', currency: 'PLN', useGrouping: 'always',
    minimumFractionDigits: 0, maximumFractionDigits: 2
  });
  const laborMoney = new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN', useGrouping: 'always' });
  const decimal = new Intl.NumberFormat('pl-PL', { useGrouping: 'always', maximumFractionDigits: 2 });
  const money = value => Number.isInteger(value) ? currency.format(value) : laborMoney.format(value);
  const format = value => decimal.format(value);
  const set = (id, value) => { byId(id).textContent = value; };
  const rows = subscriptions.map(item => {
    const { id, name } = item;
    const row = byId('bill-template').content.firstElementChild.cloneNode(true);
    const [amount, newAmount] = row.querySelectorAll('input');
    const select = row.querySelector('select');
    row.querySelector('b').textContent = name;
    amount.id = id;
    newAmount.id = id + '-new';
    amount.setAttribute('aria-label', name + ', obecna opłata miesięczna w zł');
    select.setAttribute('aria-label', name + ', decyzja po zmianie');
    newAmount.setAttribute('aria-label', name + ', nowa opłata miesięczna w zł');
    byId('bills').append(row);
    return { ...item, row, amount, newAmount, select };
  });

  const addSelect = byId('add-task');
  const choices = document.createDocumentFragment();
  const recommendations = new Map();
  for (const [group, items] of Object.entries(processes)) {
    const options = document.createElement('optgroup');
    options.label = group;
    for (const [id, label, type, text] of items) {
      options.append(new Option(label, id));
      const [title, page] = solutions[type];
      recommendations.set(id, { label, title, page, text });
    }
    choices.append(options);
  }
  addSelect.append(choices.cloneNode(true));

  const tasks = [];
  const invoices = new Map();
  const staff = byId('staff');

  function addTask(id, people) {
    const element = byId('task-template').content.firstElementChild.cloneNode(true);
    const select = element.querySelector('select');
    select.append(choices.cloneNode(true));
    select.value = id;
    const count = element.querySelector('[inputmode="numeric"]');
    count.value = people;
    const minutes = element.querySelector('[type="range"]');
    const remove = element.querySelector('.task-remove');
    const subtotal = element.querySelector('.task-subtotal');
    const task = { element, select, count, minutes, remove, subtotal };
    tasks.push(task);
    byId('tasks').append(element);
    remove.addEventListener('click', () => {
      const index = tasks.indexOf(task);
      tasks.splice(index, 1);
      element.remove();
      syncTasks();
      update();
      tasks[Math.min(index, tasks.length - 1)].select.focus();
    });
    element.querySelectorAll('[data-step]').forEach(button => {
      button.addEventListener('click', () => {
        count.value = Math.min(Number(count.dataset.max), Math.max(1,
          (readCostNumber(count) || 0) + Number(button.dataset.step)));
        update();
      });
    });
  }

  function syncTasks() {
    const taken = new Set(tasks.map(task => task.select.value));
    for (const select of [addSelect, ...tasks.map(task => task.select)]) {
      for (const option of select.options) {
        option.disabled = !option.value || (option.value !== select.value && taken.has(option.value));
      }
    }
    addSelect.hidden = tasks.length === recommendations.size;
    staff.closest('label').hidden = staff.disabled = tasks.length > 1;
    tasks.forEach(({ element, select, count, minutes, remove }, index) => {
      const suffix = index ? '-' + (index + 1) : '';
      element.querySelectorAll('.cost-error').forEach(error => error.remove());
      for (const [name, input] of [['process', select], ['people', count], ['minutes', minutes]]) {
        input.id = name + suffix;
      }
      const [taskLabel, countLabel, timeLabel] = element.querySelectorAll('label');
      taskLabel.htmlFor = select.id;
      countLabel.htmlFor = count.id;
      timeLabel.htmlFor = minutes.id;
      const title = recommendations.get(select.value).label;
      const number = 'Zadanie ' + (index + 1);
      taskLabel.textContent = number;
      element.querySelector('legend').textContent = number + '. ' + title;
      remove.setAttribute('aria-label', 'Usuń zadanie „' + title + '”');
      remove.hidden = tasks.length === 1;
    });
  }

  const agentExample = new URLSearchParams(location.search).get('przyklad') === 'agent';

  function loadProfile(reset) {
    const profile = companyProfiles[selection('size')];
    if (reset) {
      invoices.clear();
      tasks.length = 0;
      byId('tasks').replaceChildren();
      for (const input of fields.querySelectorAll('input:not([type="radio"])')) input.value = input.defaultValue;
      for (const bill of rows) {
        bill.amount.value = bill.fixed || 0;
        bill.select.value = 'keep';
        bill.users = null;
      }
      if (agentExample) {
        const hourlyCost = 80;
        const monthlyCost = hourlyCost * 8 * readCostNumber(byId('days'));
        const salary = monthlyCost / (1 + readCostNumber(byId('burden')) / 100);
        byId('salary').value = salary.toFixed(2).replace('.', ',');
        addTask('ai', profile.people);
      } else {
        addTask('erp', profile.people);
      }
      syncTasks();
    } else {
      const firstCount = readCostNumber(tasks[0].count);
      for (const { count } of tasks) {
        const n = readCostNumber(count);
        if (n === firstCount || !Number.isFinite(n) || companyProfiles[profileForStaff(n)].people > profile.people) {
          count.value = profile.people;
        }
      }
    }
  }

  function readTasks() {
    const selected = tasks.map(({ element, select, count, minutes }) => {
      const daily = Number(minutes.value);
      element.querySelector('.minute-value').textContent = daily + ' min';
      minutes.setAttribute('aria-valuetext', daily + ' minut dziennie na osobę');
      minutes.style.setProperty('--progress', daily / Number(minutes.max) * 100 + '%');
      return { id: select.value, people: readCostNumber(count), minutes: daily };
    });
    if (tasks.length === 1) staff.value = tasks[0].count.value;
    const largest = Math.max(...selected.map(task => task.people));
    if (Number.isFinite(largest)) {
      const size = profileForStaff(largest);
      fields.querySelector('input[name="size"][value="' + size + '"]').checked = true;
    }
    byId('time-warning').hidden = !(dailyMinutes(selected) > largest * 480);
    return selected;
  }

  const resetTools = fields.querySelector('.cost-tools');
  const billSection = byId('bill-section');
  const quoteSection = fields.querySelector('.cost-quote');
  const defaultTitle = byId('result-title').textContent;
  const contact = byId('result-contact');
  const defaultContact = contact.getAttribute('href');
  const defaultContactLabel = contact.firstElementChild.textContent;
  const systemContact = byId('bill-insight').querySelector('a').getAttribute('href');

  function syncBills(selected) {
    const plan = billPlan(selected);
    const agent = usesAgent(selected);
    billSection.hidden = agent;
    byId('agent-result').hidden = !agent;
    if (!agent) byId('time-margin').hidden = true;
    set('quote-step', agent ? '02' : '03');
    set('result-title', agent ? 'Ile wart jest odzyskany czas?' : defaultTitle);
    const toolsContainer = agent ? quoteSection : billSection;
    if (resetTools.parentElement !== toolsContainer) toolsContainer.append(resetTools);
    let sharedAccounts = false;
    let sharedPlan = false;
    for (const bill of rows) {
      const { id, row, amount, newAmount, select, seat, fixed } = bill;
      const usage = plan.get(id);
      row.hidden = !usage;
      select.disabled = !usage;
      amount.disabled = !usage || select.value === 'unused';
      newAmount.disabled = !usage || select.value !== 'reduce';
      row.querySelector('.cost-reduced').hidden = newAmount.disabled;
      if (!usage) continue;
      const { users, shared } = usage;
      sharedAccounts ||= shared && !!seat;
      sharedPlan ||= shared;
      const current = invoices.get(amount);
      if (seat && Number.isFinite(users) && users !== bill.users) {
        bill.users = users;
        amount.value = current ? scaleInvoice(current, users) : usage.amount;
        const reduced = invoices.get(newAmount);
        if (reduced) newAmount.value = scaleInvoice(reduced, Number(amount.value));
      }
      const hint = row.querySelector('.cost-product small');
      if (seat && Number.isFinite(users)) {
        hint.textContent = current ? 'Własna kwota · liczba kont ' + format(users) :
          (fixed ? money(fixed) + ' + ' : '') + format(users) + ' × ' + money(seat);
      } else {
        hint.textContent = fixed ? 'Opłata stała' : '';
      }
    }
    const hint = byId('bill-hint');
    hint.hidden = !sharedPlan;
    hint.textContent = sharedAccounts
      ? 'Wspólny program liczymy raz, dla największej grupy, która z niego korzysta. Jeśli grupy mają osobne konta, wpisz łączną kwotę z faktury.'
      : 'Wspólny abonament liczymy tylko raz, nawet gdy służy do kilku zadań.';
  }

  function fieldError(input, message) {
    const errorId = input.id + '-error';
    let error = byId(errorId);
    if (message) {
      if (!error) {
        error = document.createElement('span');
        error.id = errorId;
        error.className = 'cost-error';
        input.closest('.cost-input, .cost-stepper').after(error);
      }
      error.textContent = message;
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', errorId);
    } else {
      error?.remove();
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    }
  }

  function readData() {
    const selected = readTasks();
    syncBills(selected);
    const data = { tasks: selected };
    const errors = new Map();
    const inputs = fields.querySelectorAll('input[data-max]');
    for (const input of inputs) {
      if (input.disabled || (!input.required && !input.value.trim())) continue;
      data[input.id] = readCostNumber(input);
      if (!Number.isFinite(data[input.id])) {
        const kind = input.hasAttribute('data-whole') ? 'liczbę całkowitą' : 'liczbę z maks. 2 miejscami po przecinku';
        errors.set(input.id, 'Wpisz ' + kind + ' od ' + (input.dataset.min || '0') + ' do ' + format(input.dataset.max) + '.');
      }
    }
    data.bills = rows.filter(bill => !bill.row.hidden).map(({ id, name, amount, newAmount, select }) => {
      const bill = { id, name, amount: data[amount.id], mode: select.value, newAmount: data[newAmount.id] };
      if (bill.mode === 'reduce' && bill.newAmount >= bill.amount) {
        errors.set(newAmount.id, 'Wpisz kwotę niższą od obecnej opłaty.');
      }
      return bill;
    });
    for (const input of inputs) fieldError(input, errors.get(input.id));
    return { data, errors };
  }

  function showAgentResult(result, quote, hasQuote) {
    byId('comparison-intro').hidden = hasQuote;
    byId('comparison-figures').hidden = !hasQuote;
    byId('time-margin').hidden = !hasQuote;
    const cost = money(result.employer);
    if (!hasQuote) {
      set('comparison-heading', 'Agent AI czy nowy etat?');
      set('job-cost', 'Zatrudnienie jednej osoby kosztuje ' + cost + ' miesięcznie i ' + money(quote.jobYear) + ' rocznie.');
      return ' ' + byId('job-cost').textContent;
    }
    const difference = quote.jobDifference;
    set('job-month', cost);
    set('job-year', money(quote.jobYear));
    set('agent-month', money(quote.agentMonth));
    set('agent-year', money(quote.firstYear));
    set('comparison-heading', difference > 0 ? 'Ile oszczędzisz, jeśli unikniesz nowego etatu?' :
      difference < 0 ? 'O ile więcej kosztuje agent AI?' : 'Agent AI i etat kosztują tyle samo');
    set('difference-label', 'Różnica');
    byId('difference-label').parentElement.toggleAttribute('data-extra', difference < 0);
    set('difference-month', money(Math.abs(quote.monthlyDifference)));
    set('difference-year', money(Math.abs(difference)));
    set('comparison-note', 'Porównujemy jeden pełny etat z kosztem wdrożenia i 12 miesięcy pracy agenta. ' +
      'Tej różnicy nie doliczamy do wartości odzyskanego czasu.');
    const margin = quote.benefitAfterCost;
    set('time-margin', margin > 0 ? 'Po odjęciu kosztu agenta wartość odzyskanego czasu w pierwszym roku wynosi ' + money(margin) + '.'
      : margin < 0 ? 'W pierwszym roku agent kosztuje o ' + money(-margin) + ' więcej, niż wynosi wartość odzyskanego czasu.'
        : 'W pierwszym roku wartość odzyskanego czasu pokrywa dokładnie koszt agenta.');
    return ' ' + byId('job-difference').textContent + ' ' + byId('time-margin').textContent;
  }

  function showComparison(data, result) {
    const quote = compareAgent(result, data.setup, data.running);
    const hasQuote = data.setup !== undefined || data.running !== undefined;
    const workHours = format(result.hours) + ' godz.';
    const fullTime = data.days * 8;
    const cost = money(result.employer);
    set('agent-limit', quote.jobLimit ? 'Poniżej ' + money(quote.jobLimit) + ' miesięcznie' : 'Wdrożenie wyczerpuje budżet na etat');
    set('agent-info', 'Pensja i składki pracodawcy to ' + cost + ' miesięcznie. ' +
      (quote.jobLimit ? 'Porównanie zakłada, że agent przejmie te same obowiązki.' :
        'Nawet bez miesięcznych opłat agent nie będzie tańszy od etatu w pierwszym roku.'));
    set('agent-hours', 'Zespół może odzyskać ' + workHours + ' miesięcznie. Pełny etat to ' + fullTime + ' godz.');
    set('work-limit', result.hours < fullTime && quote.workLimit
      ? 'Biorąc pod uwagę tylko odzyskany czas, warto utrzymać opłatę poniżej ' + money(quote.workLimit) + ' miesięcznie.'
      : result.hours < fullTime ? 'Wartość tych godzin nie wystarczy do uzyskania nadwyżki w pierwszym roku.' : '');
    byId('job-difference').hidden = result.agent || !hasQuote;
    const diff = quote.jobDifference;
    set('job-difference', diff === 0 ? 'Agent i nowy etat kosztują tyle samo w pierwszym roku.' :
      'Przy tej wycenie agent jest o ' + money(Math.abs(diff)) + (diff > 0 ? ' tańszy' : ' droższy') + ' od etatu w pierwszym roku.');
    byId('investment').hidden = result.agent || !hasQuote;
    if (result.agent) return showAgentResult(result, quote, hasQuote);
    if (!hasQuote) return '';
    const net = quote.benefitAfterCost;
    const title = net > 0 ? 'Korzyść w pierwszym roku po odjęciu kosztów' : net < 0 ? 'Ile zabraknie do zwrotu po roku?' : 'Po roku koszty i korzyści są równe';
    set('quote-title', title);
    set('net-benefit', money(Math.abs(net)));
    const fees = result.reduction ? ' Na abonamentach zaoszczędzisz ' + money(result.reduction * 12) + '.' : '';
    set('quote-detail', 'W ciągu roku zespół odzyska czas wart ' + money(result.annualValue) + '.' +
      fees + ' Wdrożenie i 12 miesięcy obsługi kosztują razem ' + money(quote.firstYear) + '.');
    const payback = quote.payback;
    set('quote-payback', payback === null
      ? 'Miesięczne korzyści nie przekraczają opłaty za obsługę.'
      : payback === 0 ? 'Korzyść od pierwszego miesiąca.' :
        'Szacowany czas zwrotu to ' + format(payback) + ' mies. przy wykorzystaniu całego odzyskanego czasu.');
    byId('quote-payback').hidden = !quote.firstYear;
    return ' ' + title + ' ' + money(Math.abs(net)) + '.';
  }

  function showBillResult(result) {
    const { largest, before, reduction } = result;
    const period = Number(selection('period'));
    const metric = billMetric(result, period);
    byId('bill-insight').hidden = !largest;
    byId('bill-result').hidden = !metric;
    contact.setAttribute('href', largest ? systemContact : defaultContact);
    contact.firstElementChild.textContent = largest ? 'Porównaj koszty z HANDYBIZ' : defaultContactLabel;
    if (!metric) return '';

    if (largest) {
      set('bill-heading', reduction ? 'Największa opłata po zmianie' : 'Największy abonament');
      set('largest-bill', largest.name + ' · ' + money(largest.monthly * 12) + ' rocznie');
      set('bill-check', systemOffers[largest.id]);
    }

    const label = period === 12 ? 'rocznie' : 'miesięcznie';
    const amount = money(metric.amount);
    set('bill-result-title', metric.title);
    set('bill-value', amount);
    set('saving-detail', reduction
      ? 'Tyle zaoszczędzisz na opłatach przed odliczeniem kosztów wdrożenia i utrzymania.'
      : 'Przy obecnych stawkach 3 lata abonamentów to ' + money(metric.threeYears) +
        '. Sprawdzimy, czy budowa i utrzymanie własnego systemu przez ten czas będą tańsze.');
    const chart = fields.querySelector('.cost-chart');
    chart.hidden = !reduction;
    if (reduction) {
      set('before', money(before * period));
      set('after', money(result.after * period));
      chart.style.setProperty('--after', (result.after / before * 100) + '%');
    }
    return ' ' + metric.title + ' ' + amount + ' ' + label + '.';
  }

  function update() {
    const { data, errors } = readData();
    byId('cost-error').hidden = !errors.size;
    byId('figures').hidden = !!errors.size;
    if (errors.size) {
      for (const task of tasks) task.subtotal.hidden = true;
      const first = byId(errors.keys().next().value);
      const group = first.closest('details');
      set('cost-error', group ? 'Sprawdź sekcję „' + group.querySelector('summary').firstChild.textContent.trim() + '”.' : 'Sprawdź zaznaczone pole w kalkulatorze.');
      byId('bill-insight').hidden = true;
      set('mobile-month', 'Sprawdź dane');
      set('mobile-year', '—');
      byId('agent-comparison').hidden = true;
      set('cost-live', '');
      set('rate', '');
      return;
    }
    set('cost-error', '');
    const result = estimateCost(data);
    set('rate', money(data.salary) + ' brutto · ' + money(result.rate) + '/godz.');
    const month = laborMoney.format(result.value);
    const year = laborMoney.format(result.annualValue);
    set('labor-month', month);
    set('labor-year', year);
    set('mobile-month', month);
    set('mobile-year', year);
    set('hours-month', format(result.hours) + ' godz. pracy');
    set('hours-year', format(result.hours * 12) + ' godz. pracy');
    const billText = showBillResult(result);
    byId('agent-comparison').hidden = false;
    const quoteText = showComparison(data, result);
    let best = data.tasks[0];
    data.tasks.forEach((task, index) => {
      const { subtotal } = tasks[index];
      const minutes = task.people * task.minutes;
      if (minutes > best.people * best.minutes) best = task;
      subtotal.hidden = data.tasks.length === 1;
      subtotal.firstElementChild.textContent = format(minutes * data.days / 60) + ' godz. miesięcznie';
      subtotal.lastElementChild.textContent = laborMoney.format(workValue(result.employer, minutes));
    });
    byId('task-count').hidden = data.tasks.length === 1;
    set('task-count', 'Łącznie dla ' + data.tasks.length + ' zadań');
    byId('combined').hidden = !result.reduction;
    set('total-month', laborMoney.format((cents(result.value) + cents(result.reduction)) / 100));
    set('total-year', laborMoney.format((cents(result.annualValue) + 12 * cents(result.reduction)) / 100));
    const solution = recommendations.get(best.id);
    byId('priority').hidden = data.tasks.length === 1 || !result.hours;
    set('priority', 'Zacznij od zadania „' + solution.label + '”. Możesz odzyskać ' + format(best.people * best.minutes * data.days / 60) + ' godz. miesięcznie.');
    set('solution', solution.title + ' ↗');
    byId('solution').setAttribute('href', solution.page);
    set('advice', solution.text);
    set('cost-live', 'Wartość odzyskanego czasu pracy wynosi ' + month + ' miesięcznie i ' + year +
      ' rocznie.' + billText + quoteText + ' Porównanie z etatem. ' + byId('agent-limit').textContent + '.');
  }

  addSelect.addEventListener('change', () => {
    const id = addSelect.value;
    if (!id || tasks.some(task => task.select.value === id)) return;
    const last = tasks[tasks.length - 1];
    addTask(id, readCostNumber(last.count) || 1);
    addSelect.value = '';
    syncTasks();
    update();
    const next = tasks[tasks.length - 1];
    next.select.focus({ preventScroll: true });
    next.element.scrollIntoView({ block: 'nearest' });
  });

  fields.addEventListener('input', ({ target }) => {
    if (target === addSelect) return;
    if (target.name === 'size') loadProfile(false);
    if (target === staff) tasks[0].count.value = staff.value;
    if (target.matches('.cost-process')) syncTasks();
    if (target.matches('.cost-bill input')) {
      const bill = rows.find(entry => entry.amount === target || entry.newAmount === target);
      if (bill?.seat) {
        const units = target === bill.amount ? bill.users : readCostNumber(bill.amount);
        const total = readCostNumber(target);
        if (units > 0 && Number.isFinite(total)) invoices.set(target, { units, total });
        else invoices.delete(target);
      }
    }
    update();
  });
  byId('reset-cost').addEventListener('click', () => {
    loadProfile(true);
    update();
  });
  loadProfile(true);
  update();
  fields.hidden = false;
}

if (typeof module !== 'undefined') module.exports = { companyProfiles, profileForStaff, processes, billPlan, billMetric, scaleInvoice, compareAgent, estimateCost, readCostNumber };
else initCalculator();
