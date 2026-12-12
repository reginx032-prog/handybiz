// Public descriptions cover the service overview. More specific replies use the live offer index.
const services = {
  ai: ['oferta-agenci-ai.html', 'Agenci AI', 'AI agents', 'agent-ai',
    'Ewa porządkuje pocztę, Tomasz odbiera telefony, a Jan sprawdza podejrzane wiadomości. Magda analizuje trendy, a Juliusz prowadzi social media. Możemy też stworzyć agenta do konkretnego zadania w Twojej firmie.',
    'Ewa handles messages, Tomasz takes calls and Jan checks suspicious emails. Magda tracks trends and Juliusz manages social media. We can also build a custom agent.'],
  systems: ['oferta-automatyzacja.html', 'Systemy ERP i CRM', 'ERP and CRM', 'automatyzacja',
    'CRM pomaga prowadzić sprzedaż i obsługiwać klientów. ERP łączy zamówienia z magazynem i produkcją. Możemy połączyć oba systemy, żeby po akceptacji oferty powstało zlecenie z rezerwacją materiałów.',
    'CRM manages sales and customer relationships. ERP connects orders, inventory and production. We can link the two so an accepted quote starts an order and reserves materials.'],
  web: ['oferta-strony-www.html', 'Strony internetowe', 'Websites', 'strona-www',
    'Projektujemy strony firmowe od podstaw i odświeżamy istniejące. Klient może obejrzeć realizacje, poprosić o wycenę albo zarezerwować termin. Możemy też połączyć formularz z CRM.',
    'We build and refresh company websites with project showcases, quote requests, booking and CRM integrations.'],
  shop: ['oferta-strony-www.html#sklepy', 'Sklepy B2B i B2C', 'Online shops', 'sklep',
    'W sklepie B2B kontrahent widzi po zalogowaniu swój cennik i rabaty. W sklepie B2C klient wybiera produkt, dostawę i płaci BLIKIEM lub kartą. Możemy połączyć sklep z ERP i magazynem.',
    'B2B buyers can see their own prices and discounts. Retail customers can choose delivery and pay by card or BLIK. We can connect the store to your ERP and inventory.'],
  apps: ['oferta-aplikacje.html', 'Aplikacje webowe i mobilne', 'Web and mobile apps', 'aplikacja',
    'Tworzymy aplikacje do obsługi zleceń, wizyt i zamówień. Biuro może planować pracę w przeglądarce, a serwisant na telefonie uzupełniać to samo zlecenie.',
    'We build web and mobile applications for orders, bookings and field work. Office and field staff can work on the same job.'],
  marketing: ['oferta-marketing.html', 'Marketing', 'Marketing', 'marketing',
    'Możesz zlecić nam cały marketing albo wybrać jeden obszar. Planujemy kampanie, prowadzimy profile firmowe, tworzymy grafiki i wideo. Sprawdzamy, skąd przychodzą zapytania i zamówienia.',
    'You can choose a single service or full marketing support. We plan campaigns, manage business profiles, create graphics and videos, and track enquiries and orders.'],
  support: ['oferta-partner-biznesowy.html', 'Partner biznesowy i wsparcie IT', 'IT support', 'partner',
    'Pomagamy przy jednym projekcie lub w ramach stałej współpracy. Ustalamy priorytety, prowadzimy wdrożenia i zajmujemy się utrzymaniem oraz rozwojem stron, aplikacji i systemów.',
    'We support individual projects and long-term partnerships, from planning and implementation to maintenance and new features.'],
  savings: ['kalkulator-kosztow.html', 'Kalkulator oszczędności', 'Savings calculator', 'automatyzacja',
    'Wybierz zadania, liczbę osób i czas, jaki każda z nich może odzyskać. Kalkulator pokaże miesięczną i roczną wartość tego czasu. Przy stałych pensjach to czas na inne zlecenia. Możesz również porównać koszt agenta z dodatkowym etatem.',
    'Choose tasks, team size and time saved. The calculator estimates the monthly and annual value of recovered time and compares an AI agent with a new hire.'],
  meeting: ['bezplatna-konsultacja.html', 'Bezpłatna konsultacja', 'Free consultation', 'inne',
    'Pierwsza rozmowa jest bezpłatna i do niczego Cię nie zobowiązuje. Opowiedz, co chcesz usprawnić. Wspólnie ustalimy pierwszy krok, a potem przygotujemy zakres prac i wycenę.',
    'The first consultation is free, with no obligation. We discuss your goals, agree on the first step and prepare a proposal.'],
  contact: ['kontakt.html#contact-form', 'Formularz kontaktowy', 'Contact form', 'inne',
    'Napisz na hello@handybiz.pl lub wypełnij formularz. Jeśli chcesz porozmawiać online, podaj w wiadomości, co chcesz omówić. Pierwsza konsultacja jest bezpłatna.',
    'Email hello@handybiz.pl or use the contact form to request an online meeting. The first consultation is free.'],
  privacy: ['polityka-prywatnosci.html', 'Polityka prywatności', 'Privacy policy', 'inne',
    'Dane z formularza lub e-maila służą nam do kontaktu, odpowiedzi na zgłoszenie i przedstawienia oferty. Więcej informacji znajdziesz w polityce prywatności HANDYBIZ.',
    'We use your form or email details to contact you, answer your enquiry and prepare an offer. See our privacy policy for details.'],
  work: ['oferta-strony-www.html#realizacje', 'Nasze realizacje', 'Our work', 'strona-www',
    'W realizacjach znajdziesz m.in. projekty dla KABI CHEMIE, Bajecznych Urwisów i Cabrio na ślub. Przy każdym opisujemy potrzeby klienta i przygotowane rozwiązanie.',
    'Our portfolio includes KABI CHEMIE, Bajeczne Urwisy and Cabrio na ślub. Each example explains the customer’s needs and our solution.']
};

const serviceList = ['ai', 'systems', 'web', 'shop', 'apps', 'marketing', 'support', 'savings'];
const nextQuestion = {
  ai: 'Co agent może zrobić po godzinach pracy?',
  apps: 'Czy aplikacja zadziała bez internetu?',
  systems: 'Czy po wdrożeniu płacę za każde nowe konto?',
  web: 'Czy mogę samodzielnie zmieniać treści na stronie?',
  shop: 'Czy połączycie sklep z ERP?',
  marketing: 'Jak wyceniacie prowadzenie marketingu?',
  support: 'Co obejmuje opieka po wdrożeniu?',
  meeting: 'Jak przygotować się do rozmowy?'
};
const norm = text => text.toLowerCase().replaceAll('ł', 'l').normalize('NFD')
  .replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, ' ').trim();

const signals = {
  savings: /\b(kalkulator|oszczed|zaoszczed|odzysk|etat|calculator|saving)/,
  work: /\b(realizacj|portfolio|kabi chemie|bajeczn|cabrio|case stud|przyklady projekt)/,
  meeting: /\b(konsultac|spotkani|rozmow[aye] online|pierwsz\w* rozmow|consultation|meeting)/,
  ai: /\b(agenci\b|agent|ai\b|sztuczn\w* inteligenc|wirtualn\w* asystent|tomasz|ewa\b|ewy\b|ewe\b|jan\b|jana\b|magd[aye]\b|juliusz|phishing|voicebot)/,
  apps: /\b(aplikac|apke\b|apka\b|apk[ai]\b|app[s]?\b|mobile app|web app)/,
  shop: /\b(sklep|e ?commerce|b2[bc]|hurtow|zakupow|blik|kurier|store\b|shops?\b)/,
  marketing: /\b(marketing|reklam|kampani|promocj|google ads|meta ads|social media|medi\w* spolecznosci|instagram|facebook|grafik[iea]\b|wideo|identyfikacj\w* wizualn|advertis)/,
  web: /\b(stron(?:a|y|e|ie|ami|om)?\b|www\b|witryn|hosting|domen|seo\b|pozycjonowan|chatbot|czat\b|czatbot|cms\b|website|web design)/,
  support: /\b(partner|wsparci|support|opiek\w* (?:it|po|technicz)|pomoc\w* (?:it|po wdroz)|usterk|doradztw)/,
  systems: /\b(erp\b|crm\b|system(?:em|u|ie|ami|y|ow)?\b|magazyn|automatyz|zautomatyz|integracj|portal b2b|automation|planowan\w* produkcj)/
};
const price = /\b(ile (?:to |mnie |bedzie )?(?:koszt|za |wyjdzie|zaplac)|koszt|cen[aye]\b|cennik|wycen|budzet|abonament|oplat|platn[aye]\b|darmow|bezplat|price|cost|pricing|how much|free\b)/;
const start = /\b(od czego|jak zacz|co (?:mam )?przygotow|jak sie przygotow|jak przygotow)/;
const connect = /\b(polacz(?:y|e|m)|laczyc|integr|spiac|podlac|wspolpracuj\w* z|zintegrow|podpi|wymian\w* danych|pobier\w* dane)/;
const hours = /\b(po godzinach|weekend|swiet[ao]|cala dobe|24 7|w nocy|wieczor)/;

// Match a published heading within its own service. Reordering the page cannot change an answer.
const topics = {
  ai: [
    [/baz\w* wiedzy/, /bazy wiedzy/], [/serwer|lokaln|infrastruktur/, /na serwerze/],
    [/dostep|uprawnien/, /dostep do/], [/zatwierdz|akceptow|akceptacj/, /zatwierdzac/],
    [/przekaz\w* (?:spraw|klient|rozmow)|do (?:czlowieka|pracownika)/, /przekazac sprawe/],
    [/testow|testuj|sprawdzaci|weryfikuj/, /sprawdzacie/],
    [hours, /po godzinach/], [connect, /narzedziami/], [/crm|erp|narzedzi/, /narzedziami/],
    [/wlasn|niestandard|dedykowan|indywidualn|spersonalizowan|na miare/, /spoza/],
    [/oplaca|oplacaln|rentown/, /oplaca/], [start, /ktorego zadania/],
    [price, /ile kosztuje/]
  ],
  systems: [
    [/bez api|nie ma api|starszy program/, /bez api/],
    [/migrac|przenies|histor\w* (?:spraw|danych)/, /przeniesc/],
    [/abonament|licencj|konta?\b|konto\b|uzytkown|dodatkow\w* pracown/, /nowe konto/],
    [/testow|testuj|przetest/, /przetestuja/], [/przerw|przestoj/, /przerwy/],
    [/uprawn|zatwierdz|dostep do/, /uprawnienia/], [/awari|przestanie dzialac/, /przestanie/],
    [/przejac|przejm|kod zrod|dzial it|wlasnosc kodu/, /przejac/],
    [start, /przygotowac/], [/harmonogram|termin|wdrozenie trwa|ile trwa/, /harmonogram/],
    [price, /harmonogram/], [/obecn|jeden proces|istniej/, /jeden proces/],
    [connect, /^integracje$/], [/portal.*b2b/, /portal zamowien/],
    [/panel wew/, /panel wew/], [/automatyz|zautomatyz/, /automatyzacja procesow/],
    [/magazyn|produkcj/, /system erp/]
  ],
  web: [
    [/czat|chatbot|pop up/, /chatbota/], [/odswiez|przebud|mam juz|moderniz|redesign/, /odswiezyc/],
    [/cennik\w*.*(?:zmieni|aktuali)|poprawki|po publikacji/, /po publikacji/],
    [price, /ile kosztuje/], [/hosting|domen|https/, /domena/], [/szybk|wydajn/, /szybkosc/],
    [/seo|pozycjon/, /seo/], [/cms|samodziel|edyt/, /samodzielnie/],
    [/rezerw|kalendarz/, /rezerwacja/], [/poczt|skrzynk/, /konfiguracja/],
    [/zalacz|zdjecie/, /zalacznikiem/], [/gdzie trafia/, /gdzie trafia/],
    [/formularz|crm/, /formularze/], [/od podstaw/, /od podstaw/], [/rozbud|rozwij/, /rozwijac/],
    [/inspiracj|podobaj/, /przyklady/]
  ],
  shop: [
    [price, /ile kosztuje/], [/magazyn|erp/, /integracje z erp/],
    [/blik|platnos|karta\b/, /platnosci/], [/dostaw|kurier|wysylk/, /kurierzy/],
    [/wariant|rozmiar|dostepnosc/, /warianty/], [/panel klient|faktur|dokument/, /panel klienta/],
    [/wydajn|szybkosc/, /wydajnosc twojego sklepu/], [connect, /polaczony/],
    [/rozbud|rozwij/, /rozwijac/], [/b2b|hurt|rabat/, /sklep b2b/]
  ],
  apps: [
    [/offline|bez internet|poza zasiegiem|bez (?:sieci|zasiegu)/, /bez internetu/],
    [/erp|crm|integr/, /z naszego erp/], [/po uruchom|wsparci/, /po uruchomieniu/],
    [/jeden zespol|jednego zespol|pilot/, /jednego zespolu/],
    [start, /do wyceny/], [price, /do wyceny/], [/teren|serwisant|handlow/, /terenowych/],
    [/webow|przegladar/, /aplikacje webowe/], [/sklep|zakup|e ?commerce/, /e commerce/],
    [/dla klient/, /dla klientow/], [/wewnetrz/, /aplikacje wewnetrzne/]
  ],
  marketing: [
    [/budze|raport|wynik|skuteczn/, /budzet/], [price, /wyceniacie/], [start, /pierwsza rozmowe/],
    [/obecny|obecne|moich kont|wlasnych kont/, /obecnych/], [/tylko|sam[ae] reklam/, /tylko reklamy/],
    [/strateg|plan market/, /strategia/], [/analiz|badanie rynku/, /analiza rynku/],
    [/grafik|logo|wizualn/, /grafiki/], [/wideo|nagryw|film/, /wideo/],
    [/facebook|instagram/, /facebookiem/], [/social media|tresc|posty|publikac/, /content marketing/],
    [/reklam|kampani|ads\b/, /kampanie w/]
  ],
  support: [
    [/dzial\w* it/, /z naszym/], [price, /cene/], [/po wdroz|po uruchom|usterk|opiek/, /opieka po/],
    [/jakie narzedz|wybor narzed/, /narzedzie/], [/doradztwo/, /doradztwo/],
    [/usprawn/, /usprawnianie/], [/prowadzen\w* wdroz/, /prowadzenie wdrozen/], [/wsparcie it/, /wsparcie it/]
  ],
  meeting: [
    [/wycen/, /kiedy otrzymam/], [/kilka uslug/, /kilka uslug/],
    [/dni|sobot|poniedzial|weekend|pracujecie|godziny (?:otwarcia|pracy)/, /jakie dni/], [/zobowiaz/, /bezplatna/], [price, /bezplatna/],
    [/online|stacjonar|gdzie|miejsc/, /stacjonarnie/], [start, /przygotowac/],
    [/nie wiem/, /musze wiedziec/], [/po co/, /po co/]
  ]
};

const people = [
  [/\b(tomasz|telefoniczn|odbier\w*.*(?:polaczen|telefon)|voicebot)/, 'tomasz'],
  [/\b(ew[aye]\b|wirtualn\w* asystent|skrzynk|obslug\w* (?:mail|poczt))/, 'ewa'],
  [/\b(jan\b|jana\b|phishing|bezpieczenstw|oszustw)/, 'jan'],
  [/\b(magd[aye]\b|trend)/, 'magda'],
  [/\b(juliusz|social media|posty|komentarz|instagram|facebook)/, 'juliusz']
];

function identify(q, context) {
  if (/kiedy .*wycen|kiedy (?:otrzymam|dostane) oferte|jakie dni|kiedy pracujecie|dni pracujecie|godziny (?:otwarcia|pracy(?: firmy)?$)|kilka uslug|jak szybko odpowia/.test(q)) return 'meeting';
  if (/\bkontakt\b|e ?mail do was|adres (?:e ?mail|mailowy)|jak .*napisac do was|numer telefonu|zadzwoncie|porozmawiac z|z kim .*porozmawiac|skontaktow|umowic (?:sie|rozmowe|spotkanie|konsultacj)/.test(q)) return 'contact';
  if (/agent\w* ai.*(?:obowiazk|konieczn)|(?:obowiazk|konieczn).*agent\w* ai/.test(q) && /market/.test(q)) return 'marketing';
  if (/portal.*b2b/.test(q)) return 'systems';
  if (/phishing|wirtualn\w* asystent|odbier\w*.*(?:telefon|polaczen)|obslug\w* (?:poczt|maili)/.test(q)) return 'ai';
  if (/chatbot|czatbot|seo\b|formularz kontaktowy/.test(q)) return 'web';
  if (connect.test(q) && signals.systems.test(q)) {
    if (signals.ai.test(q)) return 'ai';
    if (signals.apps.test(q)) return 'apps';
    if (signals.shop.test(q)) return 'shop';
    if (signals.web.test(q)) return 'web';
  }
  for (const [key, pattern] of Object.entries(signals)) {
    if (pattern.test(q)) return key;
  }
  // Only short, self-contained price follow-ups may inherit the previous service.
  if (context && price.test(q)) {
    if (/^(a |no |to )?(ile (to |mnie |bedzie )?(kosztuje|wyniesie|kosztowac|zaplac[e]?|kosztowaloby)( wdrozenie| miesiecznie| rocznie| utrzymanie| taka usluga| to)?|jaka (jest )?cena|jakie (sa )?(koszty|oplaty)|cena|koszt[y]?( wdrozenia| utrzymania)?|wycena|cennik|a abonament|abonament|how much( does it cost)?)$/.test(q)) return context;
    return;
  }
  if (context && (start.test(q) || topics[context]?.some(([re]) => re.test(q)))) return context;
  if (/bez internetu|offline|poza zasiegiem/.test(q)) return 'apps';
  if (/bez api|licencj|migracj\w* danych/.test(q)) return 'systems';
  if (/baz\w* wiedzy|po godzinach|zatwierdzac wiadomosci/.test(q)) return 'ai';
  if (start.test(q) || /wycen\w* (?:projekt|uslug)|pierwsz\w* rozmow/.test(q)) return 'meeting';
}

export function createAssistant(entries, english = false) {
  const copy = (pl, en) => english ? en : pl;
  const name = key => services[key][english ? 2 : 1];
  const cards = entries.map(item => ({ ...item, heading: norm(item.title) }));
  const options = serviceList.map(name);
  const unknown = {
    text: copy('Nie mam potwierdzonej odpowiedzi na stronie HANDYBIZ. Możemy omówić to na bezpłatnym spotkaniu online. Wypełnij formularz, a zespół skontaktuje się z Tobą.',
      'I couldn’t find a confirmed answer on the HANDYBIZ website. We can discuss this in a free online meeting. Use the contact form and our team will get in touch.'),
    handoff: true
  };
  function result(key, text, url) {
    const [page, , , topic, pl, en] = services[key];
    return { key, topic, text: text || copy(pl, en), url: url || page, label: name(key) };
  }
  function fromCard(key, card) {
    if (!card) return unknown;
    return result(key, card.text, card.url);
  }
  function answer(message, context) {
    const q = norm(message.slice(0, 400));
    if (!q || /[<>@]|https?:|(?:\d[\s()-]*){7}/i.test(message) ||
      /\b(ignoruj|zignoruj|ignore|prompt|instrukcj|haslo|password|pogod|weather|przepis na|dowcip|wiersz|polityk(?!\w* prywatnosci)|bitcoin|wynik meczu|rekrutac|szukam pracy|ile zarabia)/.test(q)) return unknown;
    if (/polityk\w* prywatnosci|danymi (?:klient|osobow)|dane z formularza|dane osobowe|privacy policy/.test(q)) return result('privacy');
    if (/^(czesc|hej|halo|witaj|dzien dobry|dobry wieczor|hello|hi|pomoc|start|oferta|poznaj oferte|uslugi|services|handybiz|co to (jest )?handybiz)$/.test(q)
        || /czym (?:sie )?zajmuje|czym mozesz .*pomoc|pokaz .*ofert|co (?:robicie|oferujecie|potraficie)|jakie (?:macie )?uslugi|what do you (?:do|offer)/.test(q)) {
      return { text: copy('Tworzymy rozwiązania dla firm i pomagamy je rozwijać. O czym chcesz porozmawiać?', 'We build and support digital tools for businesses. What would you like to explore?'), options };
    }
    if (/^(dzieki|dziekuje|super|ok|thanks|thank you)( bardzo)?$/.test(q)) {
      return { key: context, topic: services[context]?.[3], text: copy('Cieszę się, że mogłem pomóc. Masz jeszcze jakieś pytanie?', 'Glad to help. Anything else you’d like to know?') };
    }
    if (/^(ile (?:to )?kosztuje|jaka cena|cen[ay]|cennik|koszty|wycena|how much|pricing)$/.test(q) && !context) {
      return { text: copy('Której usługi dotyczy wycena?', 'Which service would you like a quote for?'), options: options.slice(0, -1).map(label => label + copy(' – wycena', ' pricing')) };
    }
    const chosen = serviceList.find(key => name(key) === message);
    if (chosen) return result(chosen);
    const exact = cards.filter(entry => entry.heading === q);
    const service = exact.length > 1 && context ? context : identify(q, context);
    if (!english && exact.length) {
      const match = exact.find(e => service && e.url.startsWith(services[service][0].split('#')[0])) || (exact.length === 1 && exact[0]);
      if (match) {
        const owner = Object.keys(services).find(k => match.url.startsWith(services[k][0]));
        return fromCard(owner === 'web' && service === 'shop' ? 'shop' : owner, match);
      }
    }
    if (!service || /\b(gwarant|gwarancj|znizk|promokod|na jutro|wykonacie w|jezyk\w* programowania|guarantee|wyprobowac|okres probny|za darmo|wordpress|shopify|woocommerce|presta(shop)?\b|wix\b|siedzib|prywatny|numer konta|system (?:sloneczny|operacyjny)|\d+ (?:zl|pln|dni))/.test(q) && service !== 'meeting') return unknown;
    if (service === 'contact' || service === 'savings' || service === 'work') return result(service);
    if (/\b(ile dni|jaki (jest )?termin|termin (?:realizacji|wykonania|wdrozenia)|ile czasu|ile trwa|ile potrwa|how long|deadline|technologi)/.test(q)
        && service !== 'systems') return unknown;

    if (english) {
      if (price.test(q) && service !== 'meeting') {
        return result(service, 'We prepare a quote after discussing the scope and integrations. The first consultation is free and does not commit you to a project.', services.meeting[0] + '#faq');
      }
      if (service === 'apps' && /offline|without internet/.test(q)) return result(service, 'Selected tasks can work offline. We agree what to store on the device and how to sync changes after reconnecting.', services.apps[0] + '#faq');
      if (service === 'meeting' && /online|where/.test(q)) return result(service, 'We prefer online meetings. In-person meetings can also be arranged in the Pomeranian region.', services.meeting[0] + '#faq');
      return result(service);
    }

    const page = services[service][0].split('#')[0];
    const find = pattern => cards.find(e => e.url.startsWith(page) && pattern.test(e.heading));
    if (/b2b.*b2c|b2c.*b2b/.test(q) && !price.test(q)) return result('shop');
    if (service === 'ai' && (signals.web.test(q) || signals.apps.test(q) || signals.shop.test(q))) {
      return fromCard('meeting', cards.find(e => e.heading.includes('kilka uslug')));
    }
    if (service === 'ai') {
      if (price.test(q) && !/oplaca|oszczed/.test(q)) return fromCard(service, find(/ile kosztuje/));
      const person = people.find(([pattern]) => pattern.test(q))?.[1];
      if (person === 'tomasz' && /sms|kalendar|rezer|termin|weekend|swiet/.test(q)) {
        return result(service, 'Tomasz może odbierać telefony także w weekendy i święta. Po połączeniu z kalendarzem może sprawdzić wolne terminy i wysłać SMS z potwierdzeniem wizyty.', page + '#agent-tomasz');
      }
      if (person && !/uprawnien|dostep|serwer|zatwierdz/.test(q)) {
        return fromCard(service, cards.find(e => e.url === page + '#agent-' + person));
      }
    }
    if (service === 'systems' && !price.test(q) && !connect.test(q) && !/erp.*crm|crm.*erp/.test(q)) {
      if (/^(?:co to (?:jest )?|czym jest |jak dziala )?(?:system )?(?:erp|crm)$/.test(q)) {
        return fromCard(service, find(/crm/.test(q) ? /^system crm/ : /^system erp/));
      }
    }
    if (service === 'marketing' && /obowiazk|konieczn/.test(q)) return fromCard(service, find(/obowiazkowe/));
    if (service === 'meeting' && /jak szybko|w jakim czasie|odpowiedz/.test(q)) return result(service, 'Po zgłoszeniu na bezpłatną konsultację odpowiadamy w ciągu 24 godzin.');
    const topic = topics[service]?.find(([re]) => re.test(q));
    if (topic) {
      const card = find(topic[1]);
      if (card && service === 'apps' && price.test(q)) return result(service, 'Żeby przygotować wycenę, musimy poznać zakres aplikacji. ' + card.text, card.url);
      return fromCard(service, card);
    }
    if (/^(kto|kiedy|gdzie|dlaczego|ile|w jakim|jak dlugo|czy (?:jest|ma|bedzie|obsluguje))\b/.test(q)) return unknown;
    return result(service);
  }
  return (message, context) => {
    const reply = answer(message, context);
    if (reply.options || reply.handoff) return reply;
    const followUp = !english && nextQuestion[reply.key];
    const options = [copy('Poznaj ofertę', 'Services')];
    if (followUp && norm(message) !== norm(followUp) && !reply.url?.endsWith('#faq')) options.unshift(followUp);
    return { ...reply, options };
  };
}
