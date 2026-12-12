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
  savings: ['kalkulator-kosztow.html#kalkulator', 'Kalkulator oszczędności', 'Savings calculator', 'automatyzacja',
    'Wybierz zadanie, liczbę osób i liczbę minut, które każda z nich może odzyskać dziennie. Kalkulator pokaże wartość tego czasu w złotych za miesiąc i rok. Przy stałych pensjach zyskujesz czas na inne zlecenia, a wydatki na pensje pozostają takie same.',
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

// Correct only unambiguous single-letter mistakes in common service words.
const vocabulary = ('administrator administratorem formularz formularza formularzu kontakt kontaktowy ' +
  'konsultacja konsultacje spotkanie spotkania spotkac umowic wycena wycene kosztuje kosztuja ' +
  'cennik aplikacja aplikacje marketing automatyzacja automatyzacje internetowa internetowe ' +
  'prywatnosc wspolpraca wspolpracy dzialacie oferujecie').split(' ');
function oneTypo(word, target) {
  if (Math.abs(word.length - target.length) > 1) return false;
  let i = 0;
  while (i < word.length && word[i] === target[i]) i++;
  if (word.length !== target.length) {
    return word.slice(i + (word.length > target.length ? 1 : 0)) === target.slice(i + (target.length > word.length ? 1 : 0));
  }
  return word.slice(i + 1) === target.slice(i + 1) ||
    (word[i] === target[i + 1] && word[i + 1] === target[i] && word.slice(i + 2) === target.slice(i + 2));
}
function cleanQuestion(text) {
  return text.replace(/([a-vx-z])\1{2,}/g, '$1').replace(/\b[a-z]{6,}\b/g, word => {
    if (vocabulary.includes(word)) return word;
    const matches = vocabulary.filter(target => oneTypo(word, target));
    return matches.length === 1 ? matches[0] : word;
  }).replace(/^(?:hej|czesc|dzien dobry|witam|siema|halo|dobry wieczor) /, '');
}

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
const price = /\b(ile (?:to |mnie |bedzie )?(?:koszt|za |wyjdzie|zaplac|bierzecie)|koszt|cen(?:a|y|e|ie|ach|owe)?\b|cennik|wycen|widelk|budzet|abonament|oplat|platn[aye]\b|darmow|bezplat|price|cost|pricing|how much|free\b)/;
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
  if (/chatbot|czatbot|seo\b/.test(q)) return 'web';
  if (connect.test(q) && signals.systems.test(q)) {
    if (signals.ai.test(q)) return 'ai';
    if (signals.apps.test(q)) return 'apps';
    if (signals.shop.test(q)) return 'shop';
    if (signals.web.test(q)) return 'web';
  }
  for (const [key, pattern] of Object.entries(signals)) {
    if (pattern.test(q)) return key;
  }
  if (context && price.test(q)) return priceOnly.test(q) ? context : undefined;
  if (context && (start.test(q) || topics[context]?.some(([re]) => re.test(q)))) return context;
  if (/bez internetu|offline|poza zasiegiem/.test(q)) return 'apps';
  if (/bez api|licencj|migracj\w* danych/.test(q)) return 'systems';
  if (/baz\w* wiedzy|po godzinach|zatwierdzac wiadomosci/.test(q)) return 'ai';
  if (start.test(q) || /wycen\w* (?:projekt|uslug)|pierwsz\w* rozmow/.test(q)) return 'meeting';
}

const decision = /\b(oplac(?:a|i)|warto(?:\b|sc (?:czasu|pracy))|zwro(?:ci|t z|t koszt)|zysk(?:am|a|uj)|zaoszczed|oszczed|kalkulat|rentown|roi\b|etat|odzysk\w* (?:godzin|czas)|sens (?:finans|ekonomiczn)|czy (?:to )?ma sens|worth it|saving|calculator|payback)/;
const purpose = /^(?:a |ale )?(?:po co|do czego|na co) (?:mi |nam |jest |sluzy |w ogole )*(?:to|ten kalkulator|kalkulator|agent(?: ai)?|automatyzacja)(?: jest| sluzy| potrzebn\w*)?$/;
const different = /^(?:a |no |i |a co z )?(?:reszt\w*|pozostal\w*|inn\w*|co jeszcze|co dalej)(?: uslug\w*| ofert\w*| opcj\w*| mozliwosc\w*| cen\w*)?$/;
const expand = /^(?:a |no |i )?(?:jak (?:to |to dokladnie )?(?:dziala|wyglada|przebiega)|co to znaczy|rozwin|wiecej|(?:opowiedz|napisz|powiedz)(?: mi)?(?: cos)? wiecej|co konkretnie|na czym to polega|jak konkretnie|(?:podaj |pokaz )?przyklad|co dalej)$/;
const priceOnly = /^(?:a |no |to )?(?:ile (?:to |mnie |bedzie |za to )*(?:koszt\w*|wyniesie|zaplac\w*|bierzecie)(?: wdrozenie| miesiecznie| rocznie| utrzymanie| taka usluga| to)?|jak\w* (?:jest |sa |macie )?(?:cen\w*|koszty|oplaty)|cena|ceny|koszty?(?: wdrozenia| utrzymania)?|wycena|cennik|abonament|how much(?: does it cost)?|pricing)$/;
const pricingPage = /\b(?:na (?:waszej |tej )?stronie(?: handybiz)?|w serwisie|na waszym www)\b/;
const booking = /\b(?:spotka[cjmn]|konsultac|umow(?:ic|my|ie|ienie)|pogadac|porozmawiac|rozmow[aeiy]|termin rozmowy|meeting|consultation)/;
const bookingWhen = /\b(kiedy|termin\w*|dostepnosc|jutro|dzis|dzien|dni|godzinie|godziny|weekend|sobot\w*|niedziel\w*|poniedzial\w*|wtorek|srod[ae]|czwartek|piatek|when)\b/;
const assistance = ['Jak działa agent AI?', 'Czy to się opłaca?', 'Jak wygląda współpraca?'];
const privacyTopics = [
  [/\b(administrat|kto (?:zarzadza|odpowiada za) (?:moje |moimi )?dan|data controller)/, 'administrator',
    'Administratorem danych osobowych jest HANDYBIZ. W sprawach związanych z danymi możesz napisać na hello@handybiz.pl.',
    'HANDYBIZ is the data controller. For questions about your data, email hello@handybiz.pl.'],
  [/\b(?:usun\w* (?:moje |swoje )?dan|wycofa\w* zgod|moje prawa|sprostowa\w* dan|zglosic sprzeciw)/, 'prawa',
    'Prośbę o dostęp, poprawienie lub usunięcie danych wyślij na hello@handybiz.pl. W czacie nie mam dostępu do zgłoszeń.',
    'To request access, correction or deletion of your data, email hello@handybiz.pl. I cannot access enquiries from this chat.'],
  [/(?:jak dlugo|ile czasu|przechow\w*|trzyma\w*).*(?:dane|danych|zgloszeni|wiadomosc)/, 'czas',
    'Dane ze zgłoszenia przechowujemy tak długo, jak są potrzebne do celów opisanych w polityce prywatności. Pytania o konkretną sprawę wyślij na hello@handybiz.pl.',
    'Enquiry details are retained as needed for the purposes described in our privacy policy. For a specific case, email hello@handybiz.pl.'],
  [/(?:sprzedaj|udostepnia|przekazuj|kto (?:widzi|otrzymuje)|do kogo trafia|gdzie trafia).*(?:dan[ey]|zgloszeni|formularz)/, 'odbiorcy',
    'Nie sprzedajemy danych. Web3Forms sprawdza zgłoszenia z formularza pod kątem spamu i przekazuje je na nasz e-mail. Listę odbiorców znajdziesz w polityce prywatności.',
    'We do not sell personal data. Web3Forms filters spam and forwards form submissions to our email. See the privacy policy for recipients.'],
  [/\b(?:jakie dane|dane (?:kontaktowe klient|z formularza)|co o mnie wie)/, 'dane',
    'W formularzu podajesz imię i nazwisko, e-mail, temat i wiadomość. Firma i telefon są opcjonalne. Nie widzę Twoich wcześniejszych zgłoszeń. O konkretne dane zapytaj przez hello@handybiz.pl.',
    'The form asks for your name, email, topic and message. Phone and company are optional. I cannot see previous enquiries. For specifics, email hello@handybiz.pl.']
];

function isFarewell(q) {
  const request = q.replace(/(?: za (?:pomoc|rozmowe|odpowiedz|info))$/, '');
  const negative = request.replace(/^(?:(?:ja|juz|raczej|jednak|teraz|no|dzieki|dziekuje|ok|ale) )+/, '');
  if (/^nie(?: (?:dziek\w*|potrzebuje|chce|teraz|bardzo|juz|nic|wiecej|pomocy|twojej|waszej|zadnej|dziex|thx|thanks|kontakt\w*|spotkania|rozmowy|konsultacji|jestem|zainteresowan\w*|trzeba|mam|pytan|to|wszystko|prosze))*$/.test(negative)) return true;
  if (/^(?:(?:bardzo |wielkie )?(?:dzieki|dziekuje|super|thx|thanks|thank you)(?: bardzo)?|oki?|okej|dobra|nie mam ochoty|nie mam czasu|nie interesuje mnie to|nic nie potrzebuje)$/.test(request)) return true;
  if (/^(?:to (?:tyle|wszystko)|wystarczy|stop|koniec|konczymy|do zobaczenia|do widzenia|na razie|pa|nara|bye|no thanks|no thank you|goodbye|odpusc(?: sobie)?)$/.test(q)) return true;
  return /\b(?:spierdal|wypierdal|odpierdol|spadaj|wal sie|idz sobie|idz w choler|odczep sie|zostaw mnie|daj (?:mi )?spokoj|pal gum|zamknij (?:sie|czat)|nie pisz|przestan pisac)/.test(q);
}

function isNoise(q) {
  return !q || /^(?:test(?:uje)?|asdf\w*|qwert\w*|xyz|abc|xd+|lol|ha(?:ha)+|hehe\w*|h+m+|bla(?: bla)*|[0-9 ]+|.)$/.test(q)
    || (!q.includes(' ') && q.length > 6 && !/[aeiouy]/.test(q));
}

export function createAssistant(entries, english = false) {
  const copy = (pl, en) => english ? en : pl;
  const name = key => services[key][english ? 2 : 1];
  const cards = entries.map(item => ({ ...item, heading: norm(item.title) }));
  const options = serviceList.map(name);
  const unknown = Symbol('unknown');
  function result(key, text, url) {
    const [page, , , topic, pl, en] = services[key];
    return { key, topic, text: text || copy(pl, en), url: url || page, label: name(key) };
  }
  function fromCard(key, card) {
    if (!card) return unknown;
    return result(key, card.text, card.url);
  }
  const prompts = english ? ['What do you offer?', 'How much does an AI agent cost?', 'How can I estimate savings?'] : assistance;
  const quoteKeys = serviceList.filter(key => key !== 'savings');
  const labelForQuote = key => name(key) + copy(' – wycena', ' pricing');
  const overview = {
    text: copy('Tworzymy agentów AI, systemy ERP i CRM, strony, sklepy i aplikacje. Automatyzujemy pracę, prowadzimy marketing i zapewniamy wsparcie IT. Który obszar Cię interesuje?',
      'We build AI agents, ERP and CRM systems, websites, shops and apps. We also help with automation, marketing and IT support. Which service interests you?'),
    options, intent: 'overview'
  };
  function quotes(except, published = false) {
    const text = published
      ? copy('Na stronie nie ma stałego cennika wdrożeń. Pierwsza konsultacja jest bezpłatna. Po ustaleniu zakresu dostaniesz indywidualną wycenę. Wybierz usługę, żeby sprawdzić, co wpływa na cenę.',
        'There is no fixed implementation price list. The first consultation is free. Choose a service to see what affects the quote.')
      : except
        ? copy('Pozostałe usługi też wyceniamy indywidualnie. Wybierz jedną, a pokażę, od czego zależy jej cena.', 'Select another service to see how we price it.')
        : copy('Której usługi dotyczy wycena?', 'Which service would you like a quote for?');
    return { text, intent: 'quotes', options: quoteKeys.filter(key => key !== except).map(labelForQuote), calculator: true };
  }
  function explainSavings(q, state) {
    const key = signals.ai.test(q) ? 'ai' : state.key;
    const topic = services[key]?.[3] || services.savings[3];
    let text;
    if (!english) {
      if (/etat|pracownik\w* (?:czy|zamiast)|zatrudni|tansz\w* od/.test(q)) {
        text = 'Wybierz zadanie agenta i wpisz pensję brutto, składki, koszt wdrożenia oraz miesięczną opłatę. Kalkulator porówna koszt jednego etatu z kosztem agenta przez pierwszy rok. Porównanie ma sens, jeśli zakres pracy jest taki sam.';
      } else if (/abonament|licencj|oprogramowani|programach|programy/.test(q)) {
        text = 'Przy zadaniach związanych z systemami wpisz obecne opłaty i zaznacz, które się zmniejszą lub znikną. W ten sposób porównasz rachunki. Przy zadaniach agenta AI kalkulator pomija abonamenty i porównuje agenta z etatem.';
      } else if (/przyklad|pokaz jak|ile czasu/.test(q)) {
        text = 'Jeśli obsługa jednej sprawy skróci się z 6 do 2 minut, przy 50 sprawach tygodniowo zespół odzyska 3 godziny i 20 minut. Odejmij jeszcze czas na sprawdzanie odpowiedzi. W kalkulatorze wpisz swój wynik na osobę dziennie.';
      } else if (purpose.test(q) || /po co|do czego|co (?:mi )?da|co zyskam/.test(q)) {
        text = key === 'ai'
          ? 'Agent może np. przygotowywać odpowiedzi na powtarzające się pytania klientów. Sprawdź, ile czasu zostaje zespołowi po ich zatwierdzeniu i ile ten czas jest wart w porównaniu z kosztem agenta.'
          : 'Kalkulator pomaga wybrać zadanie, które warto zautomatyzować. Pokazuje, ile godzin miesięcznie możesz odzyskać, ile są warte i jak ten wynik wypada po uwzględnieniu kosztów wdrożenia i obsługi.';
      } else if (/\b(oplac|warto|zwro|roi\b|rentown|ma sens)/.test(q)) {
        text = 'Porównaj roczną wartość odzyskanego czasu z kosztem wdrożenia i 12 miesięcy obsługi. W kalkulatorze wybierz zadanie, podaj liczbę osób i zaoszczędzone minuty dziennie. Przy stałych pensjach zyskujesz czas zespołu. Sam rachunek za pensje się nie zmienia.';
      }
    }
    const followUps = ['Pokaż przykład', 'Agent AI czy etat?', 'Jak użyć kalkulatora?'];
    return { ...result('savings', text), topic, intent: 'savings',
      options: english ? ['Services'] : followUps.filter(item => norm(item) !== q).slice(0, 2) };
  }
  function formHelp(state, locationOnly) {
    return {
      key: 'contact', intent: 'form', topic: state.topic || 'inne', handoff: true, options: [],
      text: locationOnly
        ? copy('Otwórz „Przejdź do formularza kontaktowego” pod polem wiadomości. Link prowadzi od razu do formularza na stronie Kontakt. Możesz też napisać na hello@handybiz.pl.',
          'Use “Open the contact form” below the message box to go straight to the form on our Contact page. You can also email hello@handybiz.pl.')
        : copy('Chodzi o formularz na stronie Kontakt. Wpisz imię i nazwisko, e-mail, temat i krótką wiadomość. Numer telefonu i firma są opcjonalne. Link znajdziesz pod polem wiadomości.',
          'Use the form on our Contact page. Enter your name, email, topic and a short message. Your phone and company are optional. The link is below the message box.')
    };
  }
  function clarify(state) {
    const repeat = state.intent === 'clarify';
    return { intent: 'clarify', quiet: true, options: repeat ? options : prompts,
      text: repeat ? copy('Wybierz interesującą Cię usługę. Pokażę, co obejmuje i jak ustalamy cenę.', 'Choose a service to see what it covers and how we price it.')
        : copy('Mogę wyjaśnić, co potrafią nasi agenci, jak wygląda wdrożenie i kiedy automatyzacja się opłaca. Wybierz pytanie albo napisz, co chcesz usprawnić.',
          'I can explain our services, how implementation works and how to estimate savings. Pick a question or describe a task.') };
  }
  function cooperation() {
    return { ...result('meeting', copy('Zaczynamy od bezpłatnej rozmowy o Twojej firmie. Sprawdzamy, co dziś zabiera czas, a potem proponujemy plan, zakres i wycenę. Jeśli je zaakceptujesz, przechodzimy do wdrożenia.',
      'We start with a free consultation, identify bottlenecks and propose a plan, scope and quote. Once approved, we start implementation.'), '/#jak-dzialamy'),
      label: copy('Proces współpracy', 'How we work'), intent: 'process',
      options: english ? ['Free consultation'] : ['Kiedy możemy się spotkać?', 'Co przygotować na rozmowę?'] };
  }
  function industryReply(q, state) {
    const audience = /\b(?:kogo (?:obslugujecie|wspieracie)|komu pomagacie|z kim (?:pracujecie|wspolpracujecie)|dla kogo|jakie firmy|jakich (?:firm|klientow|sektorow)|jakimi firmami|jakimi klientami|kto (?:moze skorzystac|jest waszym klientem)|branz\w*|sektorach|industries|who do you work with)\b/;
    const field = /\b(?:budowl|nieruchom|medycz|stomatolog|dentyst|kosmetycz|fryzjer|beauty|restaurac|gastronom|hotel|transport|spedycj|logistycz|prawni|kancelari|handlow|producen|produkcyjn|warsztat|motoryzac|gabinet|edukac|rolni|przemysl|niszow)/;
    const specific = field.test(q) && (state.intent === 'industry' || /dla |obsluguj|wspolprac|pracujecie z|prowadze|prowadzimy|mam |pomozecie/.test(q));
    if (!audience.test(q) && !specific) return;
    if (/cena|ile koszt|jakie uslugi|czy warto|jak dziala|kogo .*przekaz|dla kogo jest (?:agent|kalkulator)/.test(q)) return;
    const past = /doswiadczen|juz (?:robili|obslugiwali)|realizacj|portfolio|przyklad/.test(q);
    const text = past
      ? copy('W realizacjach znajdziesz m.in. projekty dla przemysłu, lokalnych usług ostrzenia i wynajmu aut na ślub. Jeśli szukasz przykładu z konkretnej branży, zapytaj nas na hello@handybiz.pl.',
        'Our portfolio includes industrial services, local sharpening services and wedding car hire. Ask us at hello@handybiz.pl for a specific example.')
      : copy('Nie mamy ograniczeń branżowych. Jeśli Twoja firma działa w niszy albo ma nietypowe wymagania, opowiedz nam, jak pracujesz i co chcesz usprawnić. Sprawdzimy, jak możemy Ci pomóc.',
        'We work across industries. If you have a niche business or unusual requirements, tell us how you work and what you want to improve. We’ll see how we can help.');
    return { text, intent: 'industry', topic: 'inne', url: services.work[0], label: name('work'),
      options: english ? ['Free consultation'] : ['Jak wygląda współpraca?', 'Jak umówić spotkanie?'] };
  }
  function meetingLink(q, state) {
    const availability = /(?:macie|masz|mielibyscie|znajdziecie|znajdziemy|bedziecie mieli) (?:wolny |troche |chwile )?(?:czas|termin|chwil)|woln\w* termin|kiedy (?:mozna |jestescie )?(?:dostepni|spotka|sie widzi)|kiedy (?:wam )?pasuje|kiedy moze(?:cie|my) (?:sie spotkac|porozmawiac)|when are you (?:free|available)/;
    const wantsDate = bookingWhen.test(q) && (booking.test(q) || state.key === 'meeting' || /pracujecie|dostepni/.test(q));
    const wantsMeeting = /\b(?:spotkac|spotkajmy|umow\w* (?:sie|na|spotka\w*|rozmow\w*|konsult\w*)|zarezerwowac (?:rozmowe|konsultacje)|chc\w* (?:z wami )?(?:pogadac|porozmawiac)|jak (?:moge |mozna )?(?:sie )?(?:spotka|umow|pogadac|porozmawiac)|link do (?:spotkani|konsultac)|book a (?:meeting|consultation)|how can we meet)/;
    const date = wantsDate || availability.test(q);
    if (!date && !wantsMeeting.test(q)) return;
    if (/wycen|wdrozen|termin (?:realizacj|dostaw|wizyty)|ile (?:czasu|trwa)|po godzinach|(?:agent|tomasz).*(?:umow|termin)/.test(q)) return;
    const text = date
      ? copy('Zwykle spotykamy się od poniedziałku do piątku. Czasem możliwa jest też sobota. W formularzu zaproponuj dzień i godzinę. Zespół potwierdzi dostępność.',
        'We usually meet Monday to Friday, with occasional Saturday appointments. Suggest a time in the form and our team will confirm availability.')
      : copy('Wypełnij krótki formularz i zaproponuj dogodny termin. Najczęściej rozmawiamy online. Pierwsza konsultacja jest bezpłatna i do niczego Cię nie zobowiązuje.',
        'Use the form to suggest a time. We usually meet online. The first consultation is free, with no obligation.');
    return { ...result('meeting', text, services.meeting[0] + '#consultation-form'), quiet: true,
      label: copy('Otwórz formularz konsultacji', 'Open the consultation form'), intent: date ? 'date' : 'meeting',
      options: english ? [] : ['Jak wygląda spotkanie?', 'Jak przygotować się do rozmowy?'] };
  }
  function meetingDetails() {
    return { ...result('meeting', copy('Najczęściej rozmawiamy online. Opowiedz, co chcesz usprawnić i z jakich narzędzi korzystasz. Wspólnie ustalimy pierwszy krok. Rozmowa jest bezpłatna i nie zobowiązuje do współpracy.',
      'We usually meet online. Describe your goals and tools, and we will agree on the first step. The consultation is free and carries no obligation.')),
      intent: 'meeting', options: english ? [] : ['Jak przygotować się do rozmowy?', 'Jak umówić spotkanie?'] };
  }
  function farewell(state) {
    const texts = english ? [
      'Thanks for chatting! If you have any questions later, feel free to email hello@handybiz.pl.',
      'Of course. Take care!', 'Understood.'
    ] : [
      'Jasne, dzięki za rozmowę! Jeśli pojawią się pytania, śmiało pisz do nas na hello@handybiz.pl.',
      'W porządku. Dobrego dnia!', 'Rozumiem.'
    ];
    const step = state.intent === 'end' ? (state.step === 1 ? 2 : 1) : 0;
    return { intent: 'end', quiet: true, options: [], text: texts[step], step };
  }
  function dataSource() {
    return { intent: 'source', quiet: true, options: [],
      text: copy('Pomagam w pytaniach o ofertę HANDYBIZ. Na czacie nie udzielam informacji o źródle danych. W tej sprawie napisz proszę do naszego zespołu na hello@handybiz.pl.',
        'I can help with HANDYBIZ services. I don’t provide information about data sources in this chat. Please contact our team at hello@handybiz.pl.') };
  }
  function why(state) {
    if (english) return clarify(state);
    if (state.intent === 'subject') return { intent: 'help', quiet: true, options: prompts,
      text: 'Chcę dobrze zrozumieć pytanie. Inaczej sprawdzamy, czy agent odbierze telefon, a inaczej, czy aplikacja zadziała bez internetu. Który temat Cię interesuje?' };
    if (state.intent === 'source' || state.key === 'privacy') {
      return { intent: 'source-detail', quiet: true, options: [],
        text: 'Nie mam dostępu do Twoich zgłoszeń ani danych kontaktowych. Pytania o konkretną sprawę przyjmuje zespół HANDYBIZ pod adresem hello@handybiz.pl.' };
    }
    if (state.key === 'contact' || state.intent === 'unknown') {
      return { ...formHelp(state, false), text: 'Formularz pozwala przekazać pytanie bezpośrednio zespołowi i podać adres do odpowiedzi. Jeśli wolisz, możesz też napisać na hello@handybiz.pl.' };
    }
    if (state.key === 'meeting') {
      return { ...result('meeting', 'Żeby ocenić, co warto usprawnić w Twojej firmie i ile to może kosztować. Na pierwszą rozmowę wystarczy jeden przykład zadania, które zabiera Ci czas. To bezpłatne spotkanie, bez zobowiązań.'),
        calculator: true, options: ['Jak przygotować się do rozmowy?'] };
    }
    if (state.intent === 'price' || state.intent === 'quotes') {
      return { intent: 'price', key: state.key, topic: state.topic, calculator: true,
        text: 'Cena zależy od zakresu prac i tego, z jakimi narzędziami trzeba połączyć rozwiązanie. Dlatego najpierw ustalamy potrzeby. Jeszcze przed wyceną możesz sprawdzić, ile jest wart czas, który chcesz odzyskać.' };
    }
    const benefits = {
      ai: 'Agent może np. przygotowywać odpowiedzi na powtarzające się pytania. Zamiast pisać każdą wiadomość od zera, pracownik może sprawdzić gotowy tekst i zająć się trudniejszymi sprawami.',
      web: 'Klient może zobaczyć Twoje realizacje i od razu poprosić o wycenę. Zgłoszenie z formularza może trafić prosto do CRM.',
      shop: 'Kontrahent może sam sprawdzić swoje ceny i złożyć zamówienie. Dzięki połączeniu z magazynem pracownik nie musi przepisywać danych.',
      systems: 'Po akceptacji oferty w CRM system ERP może sam utworzyć zlecenie i zarezerwować materiały. Odpada ponowne wpisywanie zamówienia.',
      apps: 'Pracownik uzupełnia zlecenie na telefonie, a biuro korzysta z tych samych danych. Nikt nie musi przepisywać raportu po powrocie.',
      marketing: 'Żeby sprawdzić, które działania przynoszą zapytania i zamówienia, a gdzie można ograniczyć wydatki.',
      support: 'Żeby mieć do kogo zgłosić problem po wdrożeniu i móc rozwijać system razem z firmą.'
    };
    if (benefits[state.key]) return { ...result(state.key, benefits[state.key]), calculator: true };
    if (state.intent === 'end') return { quiet: true, options: [], intent: 'end', text: 'Szanuję Twoją decyzję. Możesz po prostu zamknąć okno lub wrócić z pytaniem w dowolnym momencie.' };
    if (state.key === 'savings') return explainSavings('po co to jest', state);
    return { intent: 'help', calculator: true, quiet: true, options: ['Poznaj ofertę', 'Jak działa agent AI?'],
      text: 'Mogę pomóc Ci wybrać rozwiązanie dla firmy i sprawdzić, czy warto je wdrożyć. Jeśli chcesz zacząć od liczb, w kalkulatorze porównasz koszt pracy z kosztem automatyzacji.' };
  }
  function clarifySubject(state) {
    const choices = english ? ['AI agents', 'ERP and CRM', 'Web and mobile apps']
      : ['Czy agent odbiera telefony w weekend?', 'Czy aplikacja działa bez internetu?', 'Czy połączycie sklep z ERP?'];
    return { intent: 'subject', quiet: true, options: state.intent === 'subject' ? options : choices,
      text: state.intent === 'subject'
        ? copy('Wybierz usługę poniżej. Jeśli potrzebujesz bardziej szczegółowej odpowiedzi, napisz na hello@handybiz.pl.', 'Pick a service or describe what you want to check.')
        : copy('O co dokładnie chodzi? Napisz, jaka usługa lub funkcja Cię interesuje. Jeśli sprawa jest bardziej złożona, opisz ją nam na hello@handybiz.pl.',
          'What exactly would you like to check? Tell me which service or feature you mean. For a more detailed question, email hello@handybiz.pl.') };
  }
  function respondToTone(q, state) {
    if (isFarewell(q)) return farewell(state);
    if (/^(?:ha+l+o+|halo halo)$/.test(q)) {
      return { intent: 'hello', text: copy('Halo, dzień dobry! W czym możemy pomóc?', 'Hello! How can we help?'),
        options: [copy('Poznaj ofertę', 'Services'), name('savings'), name('meeting')] };
    }
    if (/^(?:a |ale |no |to )*(?:(?:po co|dlaczego|czemu|po jaka cholere)(?: mi| nam| to| jest| w ogole| tak| wszystko)*|jaki (?:to )?ma sens|co mi to da|co z tego|co mi po tym|why)$/.test(q)) {
      return why(state);
    }
    if (/\b(?:skad|z jak\w* zrodl\w*|od kogo).*?(?:dan[eay]|informacj|wiadomosci|wiesz|wiedz|odpowiedz|moj (?:telefon|numer|mail))|zrodl\w* (?:dan|informacj|wiedzy)|czy (?:masz|macie) (?:moje )?dane\b|skad wiesz|na jakiej podstawie odpowiad|where .*information/.test(q)
      && !/trafiaj|przekaz|przechow|znajde|usuna|polityk/.test(q)) return dataSource();
    if (/\b(?:kim jestes\b|czy jestes\b|jestes (?:botem|robotem|czlowiekiem|prawdziw)|jak (?:masz na imie|sie nazywasz)|kto (?:tu )?odpowiada|kto pisze|z kim (?:pisze|rozmawiam)|czy (?:to )?bot|who are you)/.test(q)) {
      return { intent: 'help', quiet: true, options: prompts,
        text: copy('Jestem wirtualnym asystentem HANDYBIZ. Pomagam sprawdzić, co oferujemy, jak ustalamy ceny i gdzie policzyć oszczędności. Jeśli wolisz rozmowę z człowiekiem, napisz na hello@handybiz.pl.',
          'I’m the HANDYBIZ virtual assistant. I can explain our services, quotes and savings calculator. To talk to a person, email hello@handybiz.pl.') };
    }
    if (/^(?:hejka|hej|czesc|siema|witaj|witam|dzien dobry|dobry wieczor|jestes|jest tam ktos|czy ktos tu jest|co tam|co slychac|jak sie masz|co u ciebie|hello|hi)$/.test(q)) {
      return { text: copy('Cześć! Tu asystent HANDYBIZ. O co chcesz zapytać?', 'Hi! I’m the HANDYBIZ assistant. What would you like to know?'), intent: 'hello', options: [copy('Poznaj ofertę', 'Services'), name('savings'), name('meeting')] };
    }
    if (/^(?:mam (?:jeszcze )?pytanie|moge (?:o cos )?zapytac|chce zadac pytanie|mozna zapytac|mam sprawe|jest sprawa|pomozesz|dasz rade|chce porady)$/.test(q)) {
      return { intent: 'help', quiet: true, options: prompts, text: copy('Jasne, pytaj śmiało. Czego chcesz się dowiedzieć?', 'Of course. What would you like to know?') };
    }
    if (isNoise(q) || /^(?:co|aha|hmm|jak|serio|naprawde|i co|nie wiem|no i|no|to co|bez sensu|slabo|nie dziala|po polsku|co jeszcze potrafisz|pomocy|help|nic|tak sobie|kur\w*|chuj\w*|dupa|glup\w*)$/.test(q)
      || /co (?:mi )?(?:odpowiesz|potrafisz|umiesz|mozesz powiedziec)|na (?:co|jakie pytania) .*odpow|o co (?:cie )?(?:mog[e]? |mozna )?(?:za)?pytac|co wiesz|nic nie wiesz|nic nie wiem|nie rozumiesz|nie rozumiem|bez sensu|nie pomagasz|powtarzasz|what can you do/.test(q)) return clarify(state);
  }
  function priced(key) {
    const heading = {
      ai: /ile kosztuje/, systems: /harmonogram/, web: /ile kosztuje/, shop: /ile kosztuje/,
      apps: /do wyceny/, marketing: /wyceniacie/, support: /cene/
    }[key];
    const page = services[key][0].split('#')[0];
    const card = cards.find(e => e.url.startsWith(page) && heading.test(e.heading));
    if (!card) return unknown;
    const prefix = key === 'apps' ? 'Do wyceny potrzebujemy informacji o zakresie aplikacji. ' : '';
    const reply = english
      ? result(key, 'The first consultation is free. We quote each project after agreeing on the scope and integrations.', services.meeting[0] + '#faq')
      : result(key, prefix + card.text, card.url);
    return { ...reply, intent: 'price' };
  }
  function answer(message, state) {
    const raw = norm(message.slice(0, 400));
    const context = state.key;
    if (/[<>@]|https?:|(?:\d[\s()-]*){7}/i.test(message) ||
      /\b(ignoruj|zignoruj|ignore|prompt|instrukcj|haslo|password|pogod|weather|przepis na|dowcip|wiersz|polityk(?!\w* prywatnosci)|bitcoin|wynik meczu|rekrutac|szukam pracy|ile zarabia)/.test(raw)) return unknown;
    const exact = english ? [] : cards.filter(entry => entry.heading === raw);
    if (exact.length) {
      const service = exact.length > 1 && context ? context : identify(raw, context);
      const match = exact.find(e => service && e.url.startsWith(services[service][0].split('#')[0])) || (exact.length === 1 && exact[0]);
      if (match) {
        const owner = Object.keys(services).find(k => match.url.startsWith(services[k][0]));
        return fromCard(owner === 'web' && service === 'shop' ? 'shop' : owner, match);
      }
    }
    const cleaned = cleanQuestion(raw);
    const publishedPrice = price.test(cleaned) && pricingPage.test(cleaned);
    const q = publishedPrice ? cleaned.replace(pricingPage, '').replace(/\s+/g, ' ').trim() : cleaned;
    const tone = respondToTone(q, state);
    if (tone) return tone;
    if (/^(?:a |ale |no )?(?:czy )?(?:(?:to |on |ona |wam |u was |naprawde |w ogole |wszystko |juz |jeszcze |nadal |dobrze |nie )*(?:dziala|dzialaja|zadziala|dzialaloby|funkcjonuje|sprawdzi sie|jest mozliwe|da sie|mozna|potraficie|umiecie|dacie rade)(?: to| w ogole| dobrze| naprawde| u was| normalnie| juz)?|dziala to jakos|does it work|is it possible)$/.test(q)) return clarifySubject(state);
    if (/zapisuj\w* (?:czat|rozmow|wiadomosc)|histori\w* (?:czatu|rozmow)|czy (?:ten )?czat .*zapis/.test(q)) {
      return { text: copy('Pytania dopasowuję do treści strony w Twojej przeglądarce. Po zamknięciu czatu rozmowa znika. Do formularza przekazuję tylko temat, bez treści rozmowy.',
        'Matching runs in your browser. Closing the chat clears your messages. Only the topic is passed to the contact form.'), options: [], quiet: true };
    }
    for (const [pattern, anchor, pl, en] of privacyTopics) {
      if (pattern.test(q)) return { ...result('privacy', copy(pl, en), services.privacy[0] + '#' + anchor), quiet: true, options: [] };
    }
    if (/^prywatnosc$|polityk\w* prywatnosci|danymi (?:klient|osobow)|dane osobowe|rodo\b|privacy policy/.test(q)) return { ...result('privacy'), quiet: true, options: [] };
    if (signals.ai.test(q) && /\b(?:umow|zarezerw)\w*.*(?:wizy|termin|spotkan)/.test(q)) {
      return result('ai', copy('Po połączeniu z kalendarzem Tomasz może zaproponować wolne terminy podczas rozmowy z klientem i wysłać SMS z potwierdzeniem wizyty.',
        'When connected to a calendar, Tomasz can offer available times during a call and send a confirmation by SMS.'), services.ai[0] + '#agent-tomasz');
    }
    const direct = meetingLink(q, state) || industryReply(q, state);
    if (direct) return direct;
    if (/oddzwon|numer tel|jak (?:do was )?(?:zadzwonic|napisac)|jak wyslac (?:wiadomosc|zapytanie|zgloszenie)|z (?:wami|kims|czlowiekiem|zespol\w*) (?:pogadac|porozmawiac)|kontakt do (?:was|firmy|zespolu)|macie e ?mail|gdzie was znajde/.test(q)) return { ...result('contact'), handoff: true, options: [] };
    if (/(?:podac|zostawic|przekazac|wpisac).*(?:mail|telefon|dane|numer)/.test(q)) {
      return { ...formHelp(state), text: copy('Dane kontaktowe wpisz w formularzu pod linkiem na dole. Nie podawaj ich w czacie. Wiadomość trafi do zespołu dopiero po wysłaniu formularza.', 'Use the form below for contact details. Do not share them here. The team receives your enquiry only when you submit it.') };
    }
    const locating = /^(?:a |no )?(?:gdzie (?:on |go |to |ten )?(?:jest|znajde|szukac|kliknac|mam kliknac)|daj link|pokaz mi|ktory|jaki|gdzie|tu|tutaj|jak tam wejsc)$/;
    if (context === 'meeting' && (/\bformularz/.test(q) || /^(?:daj link|gdzie kliknac|gdzie on jest|gdzie go znajde)$/.test(q))) {
      return meetingLink('umow spotkanie', state);
    }
    if ((locating.test(q) && ['form', 'unknown', 'contact'].includes(state.intent)) ||
      (/\bformularz/.test(q) && !/wycen|zalacz|integrac|dodac|zrobic|stworzyc|wdroz|zbudow|zaprojekt|podpiac|na (?:moja|mojej) stron/.test(q))) {
      return formHelp(state, /gdzie|link|znajd|pokaz|klik|wejsc/.test(q) || state.intent === 'form');
    }
    if (/^(?:pomoc|start|oferta|poznaj oferte|uslugi|services|handybiz|co to (jest )?handybiz|kim jestescie|czym sie zajmujecie|co robicie|czym sie zajmuje handybiz|co to za firma|co macie|w czym pomagacie|w czym mozecie pomoc|jak mozecie mi pomoc)$/.test(q)
        || /(?:opowiedz|informacj\w*) (?:mi )?o (?:was|firmie|handybiz)|czym mozesz .*pomoc|pokaz .*ofert|co (?:oferujecie|potraficie)|jakie (?:macie )?uslugi|what do you (?:do|offer)/.test(q)) return overview;
    if (/^(?:a )?(?:jak (?:wy )?(?:dzialacie|pracujecie)|jak (?:to )?(?:wyglada|przebiega) (?:wasza |u was )?(?:wspolpraca|wdrozenie|proces)|jak zaczac(?: wspolprace)?|proces wspolpracy|od czego zaczynamy|jak to u was dziala|how do you work)$/.test(q)) return cooperation();
    const follow = expand.test(q);
    const more = different.test(q);
    if (more && (state.intent === 'price' || state.intent === 'quotes')) return quotes(context);
    if (more && q !== 'co dalej') return overview;
    if ((publishedPrice || /\bcennik\b/.test(q) && /\b(?:wasz|handybiz|zobaczyc|prosze|daj|gdzie|moge|szukam)\b/.test(q) || /(?:macie|gdzie|czy jest|pokaz|podaj).*(?:cennik|widelki|ceny|cenie|kwoty)/.test(q))
      && !Object.values(signals).some(pattern => pattern.test(q))) return quotes(null, true);
    if (decision.test(q) && /\b(?:kupic|kupowac|inwestowac w|sprzedac|wynajac|inwestycja w)\b/.test(q) && !quoteKeys.some(key => signals[key].test(q))) return unknown;
    if (decision.test(q) || purpose.test(q) || /co (?:mi )?daj\w* (?:wdrozenie|agent|automatyzacja)|ma (?:w ogole )?sens\b|jak (?:to )?(?:policzyc|wylicz\w*|oblicz\w*|liczycie)(?: oszczednosci)?$/.test(q) || (context === 'savings' && (follow || locating.test(q) || /abonament|licencj|jak uzyc|co wpisac/.test(q)))) return explainSavings(q, state);
    if (context === 'meeting' && /placic|platna|darmowa|za darmo/.test(q)) return result('meeting');
    if (/^(?:ile za to chcecie|ile za to|za ile|jaki koszt|co z cena|jak z cena|ile mam zaplacic|ile to bedzie|ile bierzecie za to)$/.test(q)) return quoteKeys.includes(context) ? priced(context) : quotes();
    if (priceOnly.test(q) && !quoteKeys.includes(context) && context !== 'meeting') return quotes();
    if ((follow && context === 'meeting') || /jak (?:wyglada|przebiega) (?:pierwsza )?(?:rozmowa|konsultacja|spotkanie)/.test(q)) return meetingDetails();
    if (/^(?:a |czy |mozna |czy mozna )?(?:online|stacjonarnie|gdzie|na miejscu|czy online)$/.test(q) && context === 'meeting' && !english) {
      return fromCard('meeting', cards.find(e => e.heading.includes('stacjonarnie')));
    }
    if (follow && !context) return /^(?:jak to dziala|jak dziala)$/.test(q) ? clarifySubject(state) : cooperation();
    if (follow && quoteKeys.includes(context)) {
      if (state.intent === 'price') return result(context);
      const example = nextQuestion[context];
      if (example) return answer(example, { key: context });
    }
    if (/^(?:tak|jasne|prosze|pewnie|ok pokaz|dalej)$/.test(q)) return overview;

    const chosen = serviceList.find(key => norm(name(key)) === q);
    const quote = quoteKeys.find(key => norm(labelForQuote(key)) === q);
    const named = identify(q);
    const carryPrice = state.intent === 'quotes' || state.intent === 'price' && /^(?:a |i |a co z )/.test(q);
    if (quote || (carryPrice && quoteKeys.includes(named) && q.split(' ').length <= 4 && !/^(?:czy|jak|co|kto|gdzie|kiedy)\b/.test(q))) {
      return priced(quote || named);
    }
    if (chosen) return result(chosen);
    if (priceOnly.test(q) && quoteKeys.includes(context) && !/abonament/.test(q)) return priced(context);
    const service = identify(q, context);
    if (!service || /\b(gwarant|gwarancj|znizk|promokod|na jutro|wykonacie w|jezyk\w* programowania|guarantee|wyprobowac|okres probny|za darmo|wordpress|shopify|woocommerce|presta(shop)?\b|wix\b|siedzib|prywatny|numer konta|system (?:sloneczny|operacyjny)|\d+ (?:zl|pln|dni))/.test(q) && service !== 'meeting') return unknown;
    if (service === 'meeting' && /ile (?:czasu|trwa|potrwa)|jak dlugo/.test(q)) {
      return { ...result('meeting', copy('Na stronie nie podajemy długości konsultacji. Napisz w formularzu, ile masz czasu i o czym chcesz porozmawiać. Zespół potwierdzi szczegóły.',
        'There is no fixed meeting duration listed. Let us know your availability and topic using the form. Our team will confirm the details.')), handoff: true, options: [] };
    }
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
    if (service === 'ai' && /skad|zrodl/.test(q)) return fromCard(service, find(/bazy wiedzy/));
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
  // Keep only intent, topic labels and a short follow-up counter.
  return (message, previous) => {
    const state = typeof previous === 'string' ? { key: previous } : previous || {};
    const q = norm(message);
    let reply = answer(message, state);
    if (reply === unknown && state.intent === 'unknown' && state.step === 1) reply = clarify(state);
    if (reply === unknown) {
      const repeat = state.intent === 'unknown';
      reply = {
        intent: 'unknown', handoff: true, topic: state.topic, step: repeat ? 1 : 0,
        text: repeat ? copy('Spróbuj wybrać temat poniżej albo napisz do zespołu. Konkretne pytanie możesz wpisać w formularzu.',
          'Choose a topic below or send the team your specific question using the form.')
          : copy('Nie znajduję tego w ofercie HANDYBIZ. Jeśli sprawa dotyczy Twojej firmy, możemy omówić ją na bezpłatnym spotkaniu online. Link do formularza jest pod polem wiadomości.',
            'I couldn’t find this on the HANDYBIZ website. We can discuss your business needs in a free online meeting. Use the form below.'),
        options: repeat ? options : [copy('Poznaj ofertę', 'Services'), name('savings')]
      };
    }
    const pricing = quoteKeys.includes(reply.key) && (reply.intent === 'price' || price.test(q));
    const intent = reply.intent || (pricing ? 'price' : reply.key);
    const followUp = !english && nextQuestion[reply.key];
    const suggested = [copy('Poznaj ofertę', 'Services')];
    if (followUp && q !== norm(followUp) && !reply.url?.endsWith('#faq')) suggested.unshift(followUp);
    const calculator = reply.calculator || (reply.key !== 'savings' && (pricing || reply.key === 'ai' && decision.test(q)));
    return {
      ...reply, options: reply.options || suggested,
      calculator: calculator ? { url: services.savings[0], label: copy('Otwórz kalkulator oszczędności', 'Estimate your savings') } : undefined,
      state: { key: reply.key, intent, topic: reply.topic, step: reply.step }
    };
  };
}
