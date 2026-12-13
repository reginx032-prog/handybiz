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
  'prywatnosc wspolpraca wspolpracy dzialacie oferujecie dzialalnosci zglosze zglosic').split(' ');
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
  });
}
const greeting = /^(?:hej+|hejka|hejko|hejo|hejcia|czesc|siema+|siemka|siemanko|siemano|elo+|eluwina|yo+|jo+|witaj|witam|witajcie|dzien dobry|dobry wieczor|ha+l+o+|hello|hi|hey|hola)\b/;
const greetingOnly = /^(?:jestes|(?:czy )?(?:jest (?:tam |tu )?ktos|ktos (?:tu |tam )?jest)|co tam|co slychac|jak sie masz|co u ciebie)$/;
const greetingRepair = /\b(?:witam sie|(?:przy)?wital[ae]m sie|(?:tylko )?(?:sie )?(?:witam|przywital[ae]m|przywitac)(?: sie)? (?:z toba|z wami)|chc(?:e|ial[ae]m) (?:tylko )?(?:sie )?przywitac|to (?:bylo )?(?:tylko )?powitanie)\b/;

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
    [price, /harmonogram/], [/obecn|jeden proces|istniej|mam(?:y)? juz (?:system|crm|erp)/, /jeden proces/],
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
const asksPurpose = /\b(?:po co|do czego|na co mi|czemu mi|co (?:mi |nam )?(?:to )?daj\w*|co (?:mi |nam )?da\b|w czym (?:mi |nam )?pom\w*|jakie (?:sa )?korzysci|do jakich zadan|jaki (?:to )?ma sens|(?:po|na) co komu|czemu warto|dlaczego warto)\b/;
const different = /^(?:a |no |i |a co z )?(?:reszt\w*|pozostal\w*|inn\w*|co jeszcze|co dalej)(?: uslug\w*| ofert\w*| opcj\w*| mozliwosc\w*| cen\w*)?$/;
const expand = /^(?:a |no |i )?(?:jak (?:to |to dokladnie )?(?:dziala|wyglada|przebiega)|co to znaczy|rozwin|wiecej|(?:opowiedz|napisz|powiedz)(?: mi)?(?: cos)? wiecej|co konkretnie|na czym to polega|jak konkretnie|(?:podaj |pokaz )?przyklad|co dalej)$/;
const priceOnly = /^(?:a |no |to )?(?:ile|ile (?:to |mnie |bedzie |za to )*(?:koszt\w*|wyniesie|zaplac\w*|bierzecie)(?: wdrozenie| miesiecznie| rocznie| utrzymanie| taka usluga| to)?|jak\w* (?:jest |sa |macie )?(?:cen\w*|koszty|oplaty)|cena|ceny|koszty?(?: wdrozenia| utrzymania)?|wycena|cennik|abonament|how much(?: does it cost)?|pricing)$/;
const pricingPage = /\b(?:na (?:waszej |tej )?stronie(?: handybiz)?|w serwisie|na waszym www)\b/;
const booking = /\b(?:spotka[cjmn]|konsultac|umow(?:ic|my|ie|ienie)|pogadac|porozmawiac|rozmow[aeiy]|termin rozmowy|meeting|consultation)/;
const bookingWhen = /\b(kiedy|termin\w*|dostepnosc|jutro|dzis|dzien|dni|godzinie|godziny|weekend|sobot\w*|niedziel\w*|poniedzial\w*|wtorek|srod[ae]|czwartek|piatek|when)\b/;
const assistance = ['Jak działa agent AI?', 'Czy to się opłaca?', 'Jak wygląda współpraca?'];

// Use the same task names for quick replies and free-text follow-ups.
const tasks = {
  mail: {
    label: 'E-maile', match: /^(?:(?:odpisywanie|odpowiadanie|odpowiedzi) na )?(?:(?:e ?)?mail\w*|poczt[ae]|wiadomosci|skrzynk[ae])$/,
    key: 'ai', anchor: '#agent-ewa',
    text: 'Klient pyta o termin dostawy. Agent przygotowuje odpowiedź na podstawie ustalonych zasad. Ty ją sprawdzasz i wysyłasz. Nie musisz za każdym razem pisać tego samego.',
    options: ['Czy mogę zatwierdzać odpowiedzi?', 'Ile kosztuje agent AI?']
  },
  calls: {
    label: 'Telefony', match: /^(?:odbieranie )?(?:telefon\w*|polaczen\w*|rozmowy telefoniczne|dzwonienie)$/,
    key: 'ai', anchor: '#agent-tomasz',
    text: 'Gdy obsługujesz klienta, agent może odebrać kolejny telefon i ustalić, czego potrzebuje rozmówca. Po połączeniu z kalendarzem może też zaproponować termin wizyty.',
    options: ['A w weekend?', 'Czy agent wyśle SMS?']
  },
  orders: {
    label: 'Zamówienia', match: /^(?:(?:obsluga|przepisywanie) )?(?:zamowien\w*|zlecen\w*|danych)$/,
    key: 'systems', anchor: '',
    text: 'Klient akceptuje ofertę. Twój system może sam utworzyć zlecenie i zarezerwować materiały. Zespół nie musi wpisywać tych samych danych drugi raz.',
    options: ['Mam już system', 'Ile kosztuje taki system?']
  }
};
const taskChoices = Object.values(tasks).map(task => task.label);
const noBusiness = /\b(?:nie (?:mam|posiadam|prowadze|prowadzimy|mamy|posiadamy) (?:jeszcze |zadnej |wlasnej |swojej |zarejestrowanej )*(?:firmy|dzialalnosci|biznesu|spolki|jdg)|bez (?:wlasnej |zarejestrowanej )?(?:firmy|dzialalnosci|jdg)|(?:osob\w*|klient\w*) (?:prywatn\w*|fizyczn\w*|indywidualn\w*)|nie jestem (?:firma|przedsiebiorca)|(?:pisze|pytam) prywatnie|(?:i |we )?(?:don t have|have no) a? ?(?:company|business)|private individual)\b/;
const unsure = /^(?:ja |sam |sama |jeszcze |w sumie |na razie |tego |nic )*(?:nie ?wiem|nie mam (?:pojecia|pomyslu)|nie jestem pew(?:ien|na|ny)|trudno powiedziec|ciezko powiedziec|nw|nwm|idk|i don t know|not sure)(?: jeszcze| co| sam| sama| czego| czego chce| czego potrzebuje| o co| o co (?:za)?pytac| od czego zaczac| co wybrac| co napisac| na razie| tak naprawde)?$/;
const simpler = /^(?:ja |tego |dalej |nadal |nic |wciaz )*(?:nie (?:rozumiem|kumam|lapie|ogarniam|czaje|czai[me]|zrozumial[ae]m)(?: tego| nic| cie| co (?:piszesz|mowisz))?|(?:nie (?:wiem|rozumiem|kumam|czaje) )?o co (?:ci |tu |w tym )?chodzi|co masz na mysli|jak to rozumiec|prosciej|po ludzku|(?:powiedz|wyjasnij|napisz|wytlumacz) (?:mi )?(?:to )?(?:prosciej|po ludzku|jeszcze raz)|co to znaczy)$/;
const giveExample = /^(?:(?:pokaz|podaj|daj|prosze o) (?:mi )?)?(?:jakis |konkretny )?(?:przyklad\w*|np|na przyklad|jak to|jak konkretnie|co konkretnie|co dokladnie|jak to dziala|jak to wyglada|pokaz|jak|wiecej|dalej|rozwin|tak|jasne|prosze)$/;
const whyOnly = /^(?:jaki (?:to )?ma sens|co mi to da|co z tego|co mi po tym|why)$/;
const whyQuestion = /\b(?:po co|dlaczego|czemu|po jaka cholere)\b(.*)$/;
const genericAction = /^(?: (?:mi|mnie|nam|to|tego|ty|ja|jest|w ogole|tak|wszystko|pytasz|mam|mamy|musze|musimy|niby|wlasciwie|robic|zrobic|liczyc|policzyc|sprawdzac|sprawdzic|dajesz|podajesz|wysylasz|podsylasz|proponujesz|pokazujesz|polecasz|mowisz|piszesz|ten|ta|link|adres|akurat|teraz|dalej))*$/;

function aside(intent, text) {
  return { intent, text, quiet: true, options: [] };
}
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
  return /\b(?:spadaj|wal sie|idz sobie|idz w choler|pal gum|zamknij (?:sie|czat)|nie pisz)/.test(q);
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
      } else if (asksPurpose.test(q) || /co zyskam/.test(q)) {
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
  function privateEnquiry(state) {
    if (state.intent === 'individual' && state.step) {
      return aside('individual', copy('Możesz napisać np. „Dzień dobry, piszę prywatnie. Potrzebuję pomocy z…”. Wyślij wiadomość na hello@handybiz.pl.',
        'For example, “Hi, I’m an individual looking for help with…” Email hello@handybiz.pl.'));
    }
    const text = state.intent === 'individual'
      ? copy('W mailu wystarczy jedno zdanie o tym, czego potrzebujesz. Napisz na hello@handybiz.pl, a zespół sprawdzi, jak może Ci pomóc.',
        'Email hello@handybiz.pl with a brief description of what you need. Our team will see how we can help.')
      : copy('Pracujemy głównie z firmami (B2B). Jeśli piszesz jako osoba prywatna, napisz na hello@handybiz.pl, czego potrzebujesz. Postaramy się pomóc.',
        'We mainly work with businesses (B2B). If you’re an individual, email hello@handybiz.pl and tell us what you need. We’ll see how we can help.');
    return { ...aside('individual', text), step: state.intent === 'individual' ? 1 : 0 };
  }
  function taskExample(id) {
    const task = tasks[id];
    return { ...result(task.key, task.text, services[task.key][0] + task.anchor),
      intent: 'example', task: id, options: task.options, calculator: true };
  }
  function phoneDetail(q) {
    const text = /sms/.test(q)
      ? 'Tak. Po rozmowie Tomasz może wysłać klientowi SMS z potwierdzeniem wizyty, krótkim podsumowaniem albo prośbą o kontakt.'
      : 'Tomasz może odbierać telefony także w weekendy i święta. Po połączeniu z kalendarzem może sprawdzić wolne terminy i wysłać SMS z potwierdzeniem wizyty.';
    return { ...result('ai', text, services.ai[0] + '#agent-tomasz'), task: 'calls',
      options: [/sms/.test(q) ? 'A w weekend?' : 'Czy wyśle SMS?', 'Ile kosztuje agent AI?'] };
  }
  function chooseTask(state) {
    const text = state.intent === 'task'
      ? 'Pomyśl o ostatnim dniu pracy. Co powtarzało się najczęściej? Wystarczy jedno słowo, np. „telefony”.'
      : 'Co chcesz sobie ułatwić? Wybierz zadanie albo opisz je w kilku słowach. Pokażę Ci konkretny przykład.';
    return { text, intent: 'task', options: taskChoices, quiet: true };
  }
  function undecided(state) {
    if (state.key === 'contact' && state.intent !== 'contactPause') {
      return { ...aside('contactPause', copy('W porządku, nie musisz teraz pisać. Jeśli zastanawiasz się, od czego zacząć, wystarczy jedno zdanie o tym, czego potrzebujesz.',
        'No rush. If you’re unsure what to write, a sentence about what you need is enough.')), key: 'contact', topic: state.topic };
    }
    if (['unsure', 'contactPause', 'end', 'idle', 'limits', 'feedback', 'free'].includes(state.intent)) {
      return { intent: 'end', quiet: true, options: [], text: copy('Jasne, nie ma pośpiechu. Jeśli coś Cię zaciekawi, pytaj śmiało.', 'No rush. Feel free to ask whenever you like.') };
    }
    return { intent: 'unsure', quiet: true, calculator: true, options: english ? ['Services'] : ['Pokaż przykład', 'Jak użyć kalkulatora?'],
      text: copy('W porządku, pytaj śmiało, kiedy coś Ci przyjdzie do głowy. Możemy stworzyć system dopasowany do Twojej firmy. W kalkulatorze sprawdzisz, ile czasu możesz odzyskać i ile jest on wart.',
        'No problem. Ask whenever you’re ready. We can build a system tailored to your business. Try the calculator to see how much time you could save and what it’s worth.') };
  }
  function report(q, state) {
    if (/^(?:(?:chce|musze|mozna|jak|gdzie|chcialbym|chcialabym) )?(?:(?:to|cos|was|cie) )?zglos(?:ze|ic|zenie|zam)(?: to| cos| was| cie| sprawe| problem| blad| gdzies| do was)*$/.test(q)) {
      return { intent: 'report', quiet: true, options: ['Błąd na stronie', 'Odpowiedź czatu', 'Nowy projekt'],
        text: 'Co dokładnie chcesz zgłosić? Chodzi o działanie strony, moją odpowiedź czy pomysł na projekt?' };
    }
    const reporting = state.intent === 'report';
    const technical = /^(?:blad na stronie|strona nie dziala|nie dziala mi strona|(?:chce )?zglos\w* (?:blad|problem) (?:na stronie|z formularzem))$/.test(q);
    if (!reporting && !technical) return;
    if (/^(?:nowy projekt|projekt|pomysl|zlecenie|zapytanie)$/.test(q)) return chooseTask(state);
    if (/^(?:(?:twoja |bledna )?odpowiedz\w*|czat|chat|ciebie|cie|bota|asystenta|twoj blad)(?: czatu| chatu| asystenta)?$/.test(q)) {
      return { intent: 'feedback', quiet: true, options: [],
        text: 'Którą odpowiedź mam wyjaśnić? Możesz też opisać pomyłkę na hello@handybiz.pl. Po zamknięciu czatu rozmowa znika, więc dołącz pytanie i odpowiedź.' };
    }
    if (technical || /^(?:(?:nie dziala|blad|problem|usterka|stron[ae]|formularz|logowanie|link|przycisk|awaria|nie moge wyslac|cos nie dziala)\b)/.test(q)) {
      return { intent: 'issue', topic: 'partner', handoff: true, options: [],
        text: 'Napisz, na której stronie pojawia się problem i co dzieje się po kliknięciu. Wyślij opis przez formularz lub na hello@handybiz.pl. Sam czat nie wysyła zgłoszeń.' };
    }
  }
  function copying(q, state) {
    const follow = state.intent === 'copy';
    const direct = /\b(?:kopiuj\w*|skopiuj\w*|kopiowa\w*|skopiowa\w*|kopiowan\w*)\b/.test(q);
    if (!follow && !direct) return;
    if (/\b(?:rozmow\w*|czat\w*|chat\w*|wiadomosc\w*|to co pisze|pytani\w*)\b/.test(q)) return chatPrivacy();
    if (/\b(?:dan[ey]\w*|formularz\w*|danych)\b/.test(q)) {
      return { ...result('privacy'), quiet: true, options: [] };
    }
    if (/\b(?:stron\w*|projek\w*|wyglad|grafik\w*|szablon\w*|witryn\w*)\b/.test(q)) {
      return result('web', 'Możesz pokazać nam stronę, która Ci się podoba, i wskazać np. jej układ lub kolory. Na tej podstawie przygotujemy własny projekt dla Twojej marki.', services.web[0] + '#faq');
    }
    if (direct) return { intent: 'copy', quiet: true, text: 'Co masz na myśli? Pytasz o treść tej rozmowy, dane z formularza czy wygląd stron, które tworzymy?',
      options: ['Treść rozmowy', 'Dane z formularza', 'Wygląd stron'] };
  }
  function chatPrivacy() {
    return aside('chat-privacy', copy('Nie zapisujemy rozmów. Pytania dopasowuję do treści strony w Twojej przeglądarce. Po zamknięciu czatu rozmowa znika. Do formularza przekazuję tylko temat.',
      'We don’t save chats. Matching runs in your browser. Closing the chat clears your messages. Only the topic is passed to the contact form.'));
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
    if (state.intent === 'individual') return privateEnquiry(state);
    if (state.intent === 'chat-privacy') return aside('limits', 'Do podpowiedzi wystarczą treści strony. Nie potrzebuję Twoich danych ani historii wcześniejszych rozmów.');
    if (state.intent === 'free') return aside('idle', 'Tylko jeśli chcesz coś szybciej znaleźć na stronie. Jeśli po prostu się rozglądasz, nie musisz nic pisać.');
    if (state.intent === 'skeptical' || state.intent === 'test') return aside('idle', 'To po prostu skrót do informacji na stronie. Korzystasz, kiedy masz na to ochotę.');
    if (state.intent === 'idle') return aside('end', 'Nie musisz nic robić. Możesz wrócić z pytaniem, kiedy chcesz.');
    if (state.intent === 'end') return { ...aside('end', state.step === 1 ? 'Rozumiem, zostawmy to.' : 'Nie będę Cię namawiać.'), step: state.step === 1 ? 2 : 1 };
    if (state.intent === 'calculator-purpose') return aside('illustration', explainSavings('pokaz przyklad', state).text);
    if (state.intent === 'guide') return aside('illustration',
      'Żeby oszczędzić Ci szukania. Na przykład od razu mogę Ci powiedzieć, że agent telefoniczny może odbierać połączenia także w weekendy.');
    if (state.intent === 'illustration') return aside('clarifyPurpose',
      'Chyba mówię o czymś innym, niż masz na myśli. O co konkretnie pytasz? Wystarczy jedno słowo, np. „agent” albo „kalkulator”.');
    if (state.intent === 'clarifyPurpose') return aside('idle',
      'Rozumiem, że pytasz o cel. Brakuje mi tylko informacji, czego to dotyczy. Nie chcę zgadywać.');
    if (state.intent === 'feedback' || state.intent === 'clarify') return aside('guide',
      'Pytam, żeby lepiej zrozumieć, czego potrzebujesz. Wystarczy napisać to po swojemu.');
    if (state.intent === 'unsure' || state.key === 'savings') return aside('calculator-purpose',
      'Żeby przed wydaniem pieniędzy sprawdzić, czy zaoszczędzony czas jest wart więcej niż wdrożenie i obsługa. Jeśli zadanie zajmuje kilka minut w miesiącu, automatyzacja może się nie opłacać.');
    if (state.intent === 'report') return { intent: 'feedback', quiet: true, options: [],
      text: 'Chcę podpowiedzieć, gdzie najlepiej zgłosić sprawę. Jeśli to tylko próba, wszystko w porządku.' };
    if (state.intent === 'example' && state.task) {
      const benefit = {
        mail: 'Żeby klient szybciej dostał odpowiedź, a Tobie zostało więcej czasu na trudniejsze sprawy.',
        calls: 'Żeby nie stracić zapytania, gdy nie możesz odebrać telefonu. Do klienta wracasz już z konkretną odpowiedzią.',
        orders: 'Żeby nie przepisywać zamówień. Wystarczy wpisać dane raz, więc jest też mniej okazji do pomyłki.'
      };
      return { key: state.key, topic: state.topic, text: benefit[state.task], intent: 'outcome', quiet: true, options: ['Jak to policzyć?'] };
    }
    if (state.intent === 'benefit' && state.key === 'ai') return taskExample('mail');
    if (state.intent === 'benefit' && state.key === 'systems') return taskExample('orders');
    if (state.intent === 'outcome') return aside('idle', 'To ma sens tylko wtedy, gdy taka praca faktycznie zabiera Ci czas. Jeśli robisz to sporadycznie, automatyzacja może się nie opłacać.');
    if (state.intent === 'benefit') return chooseTask(state);
    if (state.intent === 'task') return { intent: 'guide', quiet: true, options: taskChoices,
      text: 'Bo łatwiej pokazać korzyść na konkretnym zadaniu. Gdy codziennie wracają te same pytania, agent może przygotować odpowiedzi, a Ty tylko je sprawdzasz.' };
    if (state.intent === 'subject') return { intent: 'help', quiet: true, options: prompts,
      text: 'Chcę dobrze zrozumieć pytanie. Inaczej sprawdzamy, czy agent odbierze telefon, a inaczej, czy aplikacja zadziała bez internetu. Który temat Cię interesuje?' };
    if (state.intent === 'source' || state.key === 'privacy') {
      return { intent: 'source-detail', quiet: true, options: [],
        text: 'Nie mam dostępu do Twoich zgłoszeń ani danych kontaktowych. Pytania o konkretną sprawę przyjmuje zespół HANDYBIZ pod adresem hello@handybiz.pl.' };
    }
    if (state.intent === 'form-purpose') return aside('idle', 'Zespół może odpowiedzieć na konkretną sprawę dopiero po otrzymaniu wiadomości. Ten czat nie przekazuje rozmowy dalej.');
    if (state.intent === 'meeting-purpose') return aside('idle', 'Żeby przed podjęciem decyzji poznać zakres prac i koszt. Jeśli na razie tylko zbierasz informacje, nie musisz umawiać spotkania.');
    if (state.intent === 'price-purpose') return aside('idle', 'Jednej firmie wystarczy prosty formularz, a inna chce połączyć go z magazynem i sprzedażą. To różny zakres pracy, stąd różne ceny.');
    if (state.key === 'contact' || state.intent === 'issue') return aside('form-purpose',
      'Podałem kontakt, żeby można było zapytać zespół o szczegóły, których nie ma na stronie. Nic nie musisz wysyłać.');
    if (state.key === 'meeting') {
      return { ...result('meeting', 'Żeby ocenić, co warto usprawnić w Twojej firmie i ile to może kosztować. Na pierwszą rozmowę wystarczy jeden przykład zadania, które zabiera Ci czas. To bezpłatne spotkanie, bez zobowiązań.'), intent: 'meeting-purpose',
        calculator: true, options: ['Jak przygotować się do rozmowy?'] };
    }
    if (state.intent === 'price' || state.intent === 'quotes') {
      return { intent: 'price-purpose', key: state.key, topic: state.topic, calculator: true,
        text: 'Cena zależy od zakresu prac i tego, z jakimi narzędziami trzeba połączyć rozwiązanie. Dlatego najpierw ustalamy potrzeby. Jeszcze przed wyceną możesz sprawdzić, ile jest wart czas, który chcesz odzyskać.' };
    }
    if (state.key === 'ai') return {
      ...result('ai', 'Żeby Twój zespół miał więcej czasu dla klientów. Agent może przygotować odpowiedzi na maile lub odebrać telefon podczas spotkania. Co zajmuje Ci więcej czasu?'),
      intent: 'benefit', quiet: true, options: [tasks.mail.label, tasks.calls.label]
    };
    const benefits = {
      web: 'Klient może zobaczyć Twoje realizacje i od razu poprosić o wycenę. Zgłoszenie z formularza może trafić prosto do CRM.',
      shop: 'Kontrahent może sam sprawdzić swoje ceny i złożyć zamówienie. Dzięki połączeniu z magazynem pracownik nie musi przepisywać danych.',
      systems: 'Po akceptacji oferty w CRM system ERP może sam utworzyć zlecenie i zarezerwować materiały. Odpada ponowne wpisywanie zamówienia.',
      apps: 'Pracownik uzupełnia zlecenie na telefonie, a biuro korzysta z tych samych danych. Nikt nie musi przepisywać raportu po powrocie.',
      marketing: 'Żeby sprawdzić, które działania przynoszą zapytania i zamówienia, a gdzie można ograniczyć wydatki.',
      support: 'Żeby mieć do kogo zgłosić problem po wdrożeniu i móc rozwijać system razem z firmą.'
    };
    if (benefits[state.key]) return { ...result(state.key, benefits[state.key]), intent: 'benefit', calculator: true,
      options: [nextQuestion[state.key], labelForQuote(state.key)] };
    return aside('guide', 'Jeśli pytasz o ten czat, pomagam szybko znaleźć odpowiedź na stronie. Chodzi Ci o sam czat czy o którąś z usług?');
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
  function plainAnswer(state) {
    if (state.intent === 'outcome') return aside('feedback', 'Która część jest niejasna? Napisz, o co chodzi, a spróbuję wyjaśnić to inaczej.');
    if (['idle', 'illustration', 'clarifyPurpose', 'free', 'skeptical', 'feedback', 'test'].includes(state.intent)) {
      return aside('explain', 'Mówiąc prościej, to czat o usługach HANDYBIZ. Możesz tu zadać pytanie tak, jak w zwykłej rozmowie.');
    }
    if (state.intent === 'explain') return aside('free', 'Na przykład pytasz „Co robicie?”, a ja krótko opisuję nasze usługi. Tyle wystarczy.');
    if (state.intent === 'individual') return privateEnquiry(state);
    if (state.intent === 'price' || state.intent === 'quotes') return {
      intent: 'guide', key: state.key, topic: state.topic, options: ['Jak umówić spotkanie?'],
      text: 'Najpierw mówisz nam, czego potrzebujesz. Potem dostajesz wycenę i decydujesz, czy zaczynamy. Pierwsza rozmowa jest bezpłatna.'
    };
    if (state.key === 'savings') return explainSavings('pokaz przyklad', state);
    if (state.key === 'contact' || state.intent === 'issue') return formHelp(state, true);
    if (state.key === 'meeting') return meetingLink('jak sie spotkac', state);
    if (state.key === 'ai' || state.key === 'systems' || state.intent === 'guide' || state.intent === 'task' || state.intent === 'unsure') {
      if (state.intent === 'example') return why(state);
      return taskExample(state.key === 'systems' ? 'orders' : 'mail');
    }
    if (quoteKeys.includes(state.key)) return why(state);
    return chooseTask(state);
  }
  function smallTalk(brief, state) {
    if (/\b(?:zasmiej|smiej(?:esz)? sie|posmiej|smieszne|rozbawil|haha|hehe)\w*\b/.test(brief) && !/\bzart/.test(brief)) {
      return aside('laugh', state.intent === 'joke' ? 'Haha, jasne 😄 Za poważnie do tego podszedłem.' : 'Haha 😄 Dobra, trochę luzu też się przyda.');
    }
    if (/\b(?:zart(?:owal[ae]m|uje|ujemy|y|em|u|obliwie)?|zarcik\w*|dla jaj|dla beki|nie zalapal\w*|nabieram cie)\b/.test(brief)) {
      return aside('joke', state.intent === 'team' ? 'Teraz łapię 😄 A ja już chciałem rozpisywać zadania całemu zespołowi.' : 'Teraz łapię, to był żart 😄');
    }
    if (/^(?:sam |sama |sobie |sam sobie |juz sobie )?(?:wyjasniaj|tlumacz|opowiadaj|gadaj|wybieraj|pisz)(?: sobie| dalej| sam| sama)*$/.test(brief)) {
      return aside('idle', 'Jasne, odpuszczam. Jeśli zechcesz wrócić do tematu, jestem tutaj.');
    }
    if (/\bnie (?:znasz|masz|potrafisz podac|umiesz podac) (?:tej |na to |zadnej )?odpowiedzi\b|(?:^| )(?:nie wiesz|nie umiesz odpowiedziec|nie potrafisz odpowiedziec)(?: tego| nic| na to| jak odpowiedziec)?$/.test(brief)) {
      if (state.key === 'savings' || state.intent === 'calculator-purpose') {
        return aside('limits', 'Nie znam Twoich kosztów ani czasu, jaki zajmuje to zadanie. Bez tych liczb nie wiem, czy u Ciebie to się opłaci.');
      }
      return aside('limits', state.intent === 'limits'
        ? 'Nie mam nic więcej do dodania w tej sprawie.'
        : 'Nie udało mi się odpowiedzieć. Mogę wyjaśnić tylko to, co jest na stronie HANDYBIZ. Nie chcę zgadywać.');
    }
    if (/^(?:(?:chyba|jednak|raczej|wiec|czyli|tutaj|tu|tej odpowiedzi|odpowiedzi|jej|tego) )*nie znajde(?: tu| tutaj| tego| jej| nic| na tej stronie| u was| odpowiedzi| na to)*$/.test(brief)) {
      return aside('offerContact', 'Możliwe, że tej informacji nie ma na stronie. Jeśli chcesz, mogę podać kontakt do zespołu.');
    }
    if ((state.intent === 'offerContact' && /^(?:tak|prosze|podaj|daj|poprosze|jasne|pokaz)(?: kontakt)?$/.test(brief))
        || /^(?:(?:daj|podaj|poprosze|prosze o|macie|masz|jakis|mi|moze) )*kontakt(?: do (?:was|zespolu|firmy))?$/.test(brief)) {
      return { ...result('contact', 'Napisz na hello@handybiz.pl albo skorzystaj z formularza pod polem wiadomości.'), handoff: true, options: [] };
    }
    if (/\b(?:moge (?:tez )?nie chciec|nie mam ochoty|nie musze chciec|nie (?:rozumiesz|kumasz|czaisz).*\bnie chce\b|nie namawiaj|nie naciskaj|nie jestem zainteresowan\w*)/.test(brief)) {
      return aside('end', 'Rozumiem, masz do tego pełne prawo. Nie będę Cię namawiać.');
    }
    if (/^(?:(?:jak|czemu|dlaczego|czego|co|jak to|w sensie) )?(?:ty )?nie (?:od|z)(?:najdujesz|nalazles|nalazlas|najdziesz|najduje)(?: tego| nic| odpowiedzi)?$/.test(brief)) {
      return aside('limits', 'Czasem źle odczytuję krótkie pytanie. Korzystam tylko z treści handybiz.pl i nie zawsze trafnie dopasowuję odpowiedź.');
    }
    if (/\bnie (?:chce|chcemy|bede|musze|mam ochoty) (?:juz |nic |tego |niczego |z tego )*(?:wybierac|wybrac|klikac|odpowiadac|wypelniac)\b/.test(brief)) {
      return aside('free', 'Nic nie musisz wybierać. Możesz napisać własne pytanie albo po prostu rozejrzeć się po stronie.');
    }
    if (/^(?:o nic|nic|nic takiego|nic konkretnego|nic waznego|niewazne|nie wazne|zartuje|dla jaj|test|proba|(?:tylko )?(?:cie |sobie )?(?:testuje|sprawdzam|przetestowal[ae]m|zlamal[ae]m)(?: cie| ciebie| was| bota| tylko| sobie| asystenta)*)$/.test(brief)) {
      if (state.intent === 'test' || state.intent === 'end') return aside('end', 'Jasne, w porządku. W razie pytań jestem tutaj.');
      return aside('test', 'Jasne, rozumiem. Jeśli tylko mnie sprawdzasz, śmiało! Jestem prostym asystentem. Streszczam stronę HANDYBIZ i odpowiadam na podstawowe pytania.');
    }
    if (/\b(?:tylko (?:wyjasnia|tlumacz|odpowiada|streszcza|pokazuj)|tyle (?:tylko )?(?:mozesz|potrafisz|umiesz)|nic wiecej (?:nie )?(?:mozesz|potrafisz|umiesz))/.test(brief)
        || /^(?:po co (?:ten |mi |jest )*(?:czat|chat|bot|asystent)|po co (?:tu )?jestes|co ty w ogole robisz)$/.test(brief)) {
      return aside('explain', 'Moja rola jest prosta. Streszczam informacje ze strony i odpowiadam na podstawowe pytania. Nie wysyłam zgłoszeń ani nie rezerwuję terminów.');
    }
    if (/^(?:ta|mhm|aha|no tak|pewnie ze tak|no pewnie|akurat|jasne jasne|serio|naprawde|dobre sobie|no dobra|i tyle|i co z tego|chyba tak|xd+|(?:ha|he)+)$/.test(brief)) {
      return aside('skeptical', state.intent === 'skeptical' ? 'Rozumiem, zostawmy to tutaj.' : 'Jasne. Jeśli zechcesz coś sprawdzić, jestem tutaj.');
    }
    if (/\b(?:piszesz|mowisz|odpowiadasz|wklejasz|powtarzasz|znowu|ciagle|w kolko|caly czas|znow|dalej|nadal)\b.*\b(?:to samo|tak samo|w kolko)\b|(?:sie powtarzasz|powtarzasz sie|^to samo$|nie o to (?:mi )?(?:chodzi|chodzilo)|nie rozumiesz mnie|mnie nie rozumiesz|^nie rozumiesz$|nie pomagasz|nie odpowiadasz na pytanie)/.test(brief)) {
      if (state.intent === 'feedback') return aside('feedback', 'Mogę wyjaśnić tylko to, co jest na stronie. Jeśli potrzebujesz dokładniejszej odpowiedzi, napisz na hello@handybiz.pl.');
      return { ...aside('feedback', 'Chyba źle Cię zrozumiałem. Spróbujmy inaczej. Co chcesz ustalić? Wystarczy kilka słów.'), key: state.key, topic: state.topic };
    }
    if (/^(?:(?:jaki|jaka|ty|jestes|jestes taki|co za|ale z ciebie) )*(?:glup\w*|idiot\w*|debil\w*|slab\w*|beznadziej\w*|bez sensu|nic nie wiesz|nic nie umiesz)(?: jestes| bot| czat| jest| ten bot)?$/.test(brief)) {
      return aside('feedback', 'Chyba nie trafiłem z odpowiedzią. Co chcesz ustalić? Jeśli wolisz zapytać kogoś z zespołu, napisz na hello@handybiz.pl.');
    }
  }
  function workGoal(brief, state) {
    const team = /\b(?:pracownik\w*|zaloge|zespol\w*|ludzi|kadry|etaty|personel)\b/.test(brief);
    if (/\b(?:zwolnic|zwalniac|wyrzucic|wywalic|zredukowac|zastapic|pozbyc sie)\b/.test(brief)
        && (team || /\b(?:ich|go|ja|zatrudnienie|czesc zalogi)\b/.test(brief) && ['team', 'joke', 'laugh'].includes(state.intent))) {
      return { intent: 'staffing', quiet: true, options: taskChoices,
        text: 'Mogę pomóc ocenić, które zadania da się zautomatyzować. Samo odzyskanie kilku godzin nie oznacza, że można zrezygnować z etatu. Co Twój zespół robi codziennie?' };
    }
    if (/^(?:(?:moi|nasi|moj|nasz|o|chodzi mi o|to sa|glownie|wlasnie) )*(?:pracownicy|pracownik\w*|zespol|personel|ludzie|zaloga|kadry)$/.test(brief)) {
      return { intent: 'team', quiet: true, options: ['Odciążyć zespół', 'Podział pracy', 'Koszt pracy'],
        text: state.intent === 'suggestion'
          ? 'Czyli na maile odpisuje zespół. Co jest dla Ciebie ważniejsze? Mniej czasu na odpisywanie, lepszy podział zadań czy sprawdzenie kosztów pracy?'
          : 'Co masz na myśli? Chcesz odciążyć pracowników, lepiej podzielić zadania czy sprawdzić, ile kosztuje Was powtarzalna praca?' };
    }
    if (state.intent === 'team') {
      if (/odciaz|pierwsz|mniej (?:pracy|czasu)/.test(brief)) return chooseTask(state);
      if (/podzial|podzielic|organizacj|drugie|grafik/.test(brief)) return {
        ...result('apps', 'W jednej aplikacji biuro może przydzielać zlecenia, a pracownicy aktualizować je na telefonie. Wszyscy widzą, jak idzie praca.'),
        options: ['Czy aplikacja działa bez internetu?', 'Czy można połączyć aplikację z CRM?']
      };
      if (/koszt\w* pracy|trzecie|ile kosztuje praca/.test(brief)) return explainSavings('kalkulator', state);
    }
    if (/^(?:zaczynamy|zaczynaj|zacznijmy|zaczynam|mozemy zaczac|jedziemy|dawaj|dawajmy|dzialamy|do dziela|lecimy|sprobujmy|od czego zaczac)$/.test(brief)) {
      return chooseTask(state);
    }
    const recommends = /^(?:ty )?co (?:mi )?(?:proponujesz|doradzasz|polecasz|mozesz mi zaproponowac)$/.test(brief);
    if (recommends || (/\b(?:zaproponuj|podpowiedz|wymysl|zaproponujesz|podsun)\b/.test(brief)
        && /(?:cos(?: innego)?|jakis pomysl|przyklad|jakas opcje|rozwiazanie|od czego zaczac|ty|mi|zaproponuj|podpowiedz)$/.test(brief))) {
      if (state.intent === 'example' || state.intent === 'suggestion') return taskExample(state.task === 'calls' ? 'orders' : 'calls');
      return { intent: 'suggestion', key: 'ai', topic: services.ai[3], task: 'mail', quiet: true,
        text: 'Zacznijmy od poczty. Jeśli klienci często pytają o to samo, agent może przygotować odpowiedzi do zatwierdzenia. Kto u Was odpisuje na takie wiadomości?',
        options: ['Ja', 'Pracownicy', 'Inny przykład'] };
    }
    if (state.intent === 'suggestion') {
      if (/^(?:ja|sam|sama|osobiscie|ja sam|ja sama)$/.test(brief)) return taskExample('mail');
      if (/inn\w* przyklad|cos innego/.test(brief)) return taskExample('calls');
    }
  }
  function purposeReply(brief, state) {
    if (whyOnly.test(brief)) return why(state);
    const question = brief.match(whyQuestion);
    if (!question) return;
    const action = question[1];
    if (/\b(?:wybrac|wybierac|wybieram|klikac|kliknac|zaznaczac|zaznaczyc)\b/.test(action) && !identify(action)) {
      return aside('free', 'Nie musisz nic wybierać. Przyciski to tylko przykłady pytań. Możesz napisać po swojemu.');
    }
    if (/\b(?:kontakt|formularz|mail|adres e mail)\b/.test(action)) return why({ key: 'contact' });
    if (/\bkalkulator\w*/.test(action)) return why({ key: 'savings' });
    if (genericAction.test(action)) return why(state);
  }
  function shortReply(q, state) {
    // Drop conversational fillers only for these short turns, not for FAQ matching.
    const brief = q.replace(/^(?:(?:a|ale|no|dobra|ok|okej|wiec|to|wiesz|(?:ha|he)+|xd+) )+/, '');
    if (noBusiness.test(q) || /^(?:prywatnie|jako osoba prywatna|dla osoby prywatnej|dla siebie|bez firmy)$/.test(brief)) return privateEnquiry(state);
    if (unsure.test(brief)) return undecided(state);
    if (english) return whyOnly.test(brief) ? why(state) : undefined;
    const reason = purposeReply(brief, state);
    if (reason) return reason;
    if (['guide', 'illustration', 'clarifyPurpose', 'idle'].includes(state.intent)) {
      const subject = brief.replace(/^(?:o |chodzi (?:mi )?o |pytam o |ten |sam )+/, '');
      if (/^(?:czat|chat|bot|asystent|ciebie)$/.test(subject)) return aside('illustration',
        'Streszczam ofertę HANDYBIZ i odpowiadam na podstawowe pytania. Nie musisz przeglądać każdej podstrony.');
      if (/^(?:ofert[ae]|uslug\w*|wasze uslugi)$/.test(subject)) return overview;
      if (/^(?:agenci|agent\w*|ai|automatyzacja|system\w*|crm|erp|kalkulator)(?: ai)?$/.test(subject)) return why({ key: identify(subject) });
    }
    const asideReply = smallTalk(brief, state);
    if (asideReply) return asideReply;
    if (/^(?:czy )?(?:ten |wasz )?(?:chat|czat|bot|asystent) (?:tu )?dziala$|^(?:czy )?dziala (?:ten )?(?:chat|czat|bot|asystent)$/.test(brief)) {
      return aside('explain', 'Tak, jestem tutaj. Możesz zapytać mnie o usługi HANDYBIZ. Co chcesz sprawdzić?');
    }
    const issue = report(brief, state) || copying(brief, state) || workGoal(brief, state);
    if (issue) return issue;
    if (state.intent === 'individual') {
      if (/^(?:co to (?:jest )?|co znaczy )?b2b$/.test(brief)) return aside('individual', 'B2B oznacza współpracę między firmami. Jeśli piszesz prywatnie, możesz opisać swoją sprawę na hello@handybiz.pl.');
      if (/^(?:jak|gdzie|co (?:mam )?(?:napisac|podac)|na jaki (?:adres|mail)|jaki (?:adres|mail)|e ?mail|co dalej|jak to wyglada)$/.test(brief)) return privateEnquiry(state);
    }
    if (/^(?:o co (?:cie |sie )?(?:mam |moge |mozna |warto |mam sie )?(?:za|s)?pytac|co (?:mam |moge )?(?:napisac|spytac|wybrac)|jakie pytania)$/.test(brief)) {
      return { intent: 'ideas', quiet: true, options: ['Po co mi agent AI?', 'Jak obliczyć oszczędności?', 'Jak wygląda pierwsza konsultacja?'],
        text: 'Możesz zapytać, jak szybciej odpowiadać klientom albo czy opłaca się zautomatyzować część pracy. Wybierz pytanie lub napisz, co chcesz osiągnąć.' };
    }
    if (/^(?:czego|co) (?:ty )?nie (?:wiesz|rozumiesz|ma na stronie)$/.test(brief)) {
      return { intent: 'clarify', quiet: true, options: taskChoices,
        text: 'Nie udało mi się dopasować pytania do treści strony. Co chcesz zrobić? Wystarczy krótki przykład.' };
    }
    if (simpler.test(brief) || /^(?:co|co to|co to jest|co dalej z tym|w sensie|czyli|ze co|i|i co|co takiego)$/.test(brief)) {
      if (state.intent === 'end' || state.intent === 'test') return { intent: 'help', quiet: true, options: [],
        text: 'Chodziło mi o to, że możesz wrócić z pytaniem, kiedy chcesz. Co chcesz wiedzieć?' };
      return plainAnswer(state);
    }

    if (state.intent === 'sales' && /^(?:klienci|klientow|klient|drugie)$/.test(brief)) return chooseTask(state);
    if (/^(?:sprzedaz|klienci|klientow|klient|sprzedawac|wiecej klientow|chce wiecej klientow|zwiekszyc sprzedaz|pozyskiwanie klientow)$/.test(brief)) {
      return { intent: 'sales', quiet: true, text: 'Chcesz zdobyć więcej zapytań czy szybciej obsłużyć klientów, którzy już do Ciebie piszą i dzwonią?',
        options: ['Więcej zapytań', 'Obsługa klientów'] };
    }
    if (/^(?:wiecej zapytan|pozyskac klientow|zdobyc klientow|pierwsze|to pierwsze)$/.test(brief) && (state.intent === 'sales' || /klientow|zapytan/.test(brief))) {
      return { ...result('marketing', 'Możemy przygotować kampanię i sprawdzić, które reklamy przynoszą zapytania. Na stronie klient może od razu poprosić o wycenę.'),
        options: ['Jak wyceniacie prowadzenie marketingu?', 'Strony internetowe'] };
    }
    if (/^obslug\w* klient\w*$/.test(brief)) return chooseTask(state);
    const activity = brief.replace(/^(?:(?:chodzi (?:mi )?o|mysle o|najwiecej czasu zajmuje mi|glownie|chyba|raczej|bardziej|np|na przyklad|wybieram|chodzi o te) )+/, '');
    const task = Object.keys(tasks).find(id => tasks[id].match.test(activity));
    if (task) return taskExample(task);
    if (state.task === 'calls' && /^(?:w |i |czy |tez |moze |wysle |wysylac |agent |tomasz |obsluzy )*(?:weekend\w*|swieta|sms\w*|kalendarz\w*|rezerwacj\w*)(?: tez)?$/.test(brief)) {
      return phoneDetail(brief);
    }
    if (giveExample.test(brief)) {
      if (state.intent === 'unsure' || state.intent === 'task' || state.intent === 'guide' || state.intent === 'ideas' || state.intent === 'feedback') return plainAnswer(state);
      if (state.intent === 'benefit' && ['ai', 'systems'].includes(state.key)) return why(state);
      if (state.intent === 'example') return explainSavings('pokaz przyklad', state);
      if (state.intent === 'hello' || state.intent === 'help' || state.intent === 'unknown') return chooseTask(state);
    }
    if (asksPurpose.test(q) && !signals.savings.test(q) && !/\b(?:cen|koszt|wycen|abonament|oplac|termin|dostep|dane|danych|uprawnien|formularz)/.test(q)) {
      const key = identify(q);
      if (quoteKeys.includes(key)) return why(state.intent === 'benefit' && state.key === key ? state : { key });
      if (/\b(?:one|oni|im|ich|one sa|to sluzy|to daje)\b/.test(brief)) return why(state);
    }
  }
  function respondToTone(q, state) {
    if (/\b(?:daj (?:mi )?spokoj|zostaw mnie|odczep sie|przestan pisac|spierdal|spierdziel|spieprzaj|wypierdal|odpierdol)/.test(q)) {
      return aside('end', copy(state.intent === 'end' ? 'W porządku.' : 'Jasne, kończymy. Dobrego dnia!', 'Understood. Take care!'));
    }
    if (isFarewell(q)) return farewell(state);
    const short = shortReply(q, state);
    if (short) return short;
    if (/\b(?:skad|z jak\w* zrodl\w*|od kogo).*?(?:dan[eay]|informacj|wiadomosci|wiesz|wiedz|odpowiedz|moj (?:telefon|numer|mail))|zrodl\w* (?:dan|informacj|wiedzy)|czy (?:masz|macie) (?:moje )?dane\b|skad wiesz|na jakiej podstawie odpowiad|where .*information/.test(q)
      && !/trafiaj|przekaz|przechow|znajde|usuna|polityk/.test(q)) return dataSource();
    if (/\b(?:kim jestes\b|czy jestes\b|jestes (?:botem|robotem|czlowiekiem|prawdziw)|jak (?:masz na imie|sie nazywasz)|kto (?:tu )?odpowiada|kto pisze|z kim (?:pisze|rozmawiam)|czy (?:to )?bot|who are you)/.test(q)) {
      return { intent: 'help', quiet: true, options: prompts,
        text: copy('Jestem wirtualnym asystentem HANDYBIZ. Pomagam sprawdzić, co oferujemy, jak ustalamy ceny i gdzie policzyć oszczędności. Jeśli wolisz rozmowę z człowiekiem, napisz na hello@handybiz.pl.',
          'I’m the HANDYBIZ virtual assistant. I can explain our services, quotes and savings calculator. To talk to a person, email hello@handybiz.pl.') };
    }
    if (/^(?:mam (?:jeszcze )?pytanie|moge (?:o cos )?zapytac|chce zadac pytanie|mozna zapytac|mam sprawe|jest sprawa|pomozesz|dasz rade|chce porady)$/.test(q)) {
      return { intent: 'help', quiet: true, options: prompts, text: copy('Jasne, pytaj śmiało. Czego chcesz się dowiedzieć?', 'Of course. What would you like to know?') };
    }
    if (isNoise(q) || /^(?:aha|hmm|jak|serio|naprawde|no|nie dziala|po polsku|co jeszcze potrafisz|pomocy|help|tak sobie|kur\w*|chuj\w*|dupa|glup\w*)$/.test(q)
      || /co (?:mi )?(?:odpowiesz|potrafisz|umiesz|mozesz powiedziec)|na (?:co|jakie pytania) .*odpow|co wiesz|what can you do/.test(q)) return clarify(state);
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
  function sayHello(q, state) {
    if (greetingRepair.test(q)) return aside('hello', copy('Cześć! Teraz rozumiem, to było powitanie. Miło Cię widzieć!', 'Hi! I see you were just saying hello. Nice to meet you!'));
    if (state.intent === 'hello') {
      const step = state.step === 1 ? 2 : 1;
      return { ...aside('hello', step === 1 ? copy('Hej! Miło Cię widzieć.', 'Hey! Good to see you.') : copy('Siema! Jestem tutaj.', 'Hi again! I’m here.')), step };
    }
    const text = /^ha+l+o+/.test(q) ? 'Halo, dzień dobry! W czym możemy pomóc?'
      : /^(?:elo|yo|jo|siem|hej)/.test(q) ? 'Hej! W czym mogę pomóc?'
      : 'Cześć! Tu asystent HANDYBIZ. O co chcesz zapytać?';
    return { intent: 'hello', text: copy(text, 'Hi! I’m the HANDYBIZ assistant. What would you like to know?'),
      options: [copy('Poznaj ofertę', 'Services'), name('savings'), name('meeting')] };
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
    const normalized = cleanQuestion(raw);
    const cleaned = normalized.replace(greeting, '').trim()
      .replace(/^.*\bpytam (?:sie )?(?=po co\b|czemu\b|dlaczego\b|ile koszt)/, '');
    if (greetingRepair.test(normalized) || greetingOnly.test(cleaned) ||
        (greeting.test(normalized) && (!cleaned || /^(?:panstwu|wszystkim|tam|ziom|bot|bocie|asystencie|ponownie|ci|wam)$/.test(cleaned) ||
          greeting.test(cleaned) && !cleaned.includes(' ')))) return sayHello(normalized, state);
    const publishedPrice = price.test(cleaned) && pricingPage.test(cleaned);
    const q = publishedPrice ? cleaned.replace(pricingPage, '').replace(/\s+/g, ' ').trim() : cleaned;
    const tone = respondToTone(q, state);
    if (tone) return tone;
    if (/^(?:a |ale |no )?(?:czy )?(?:(?:to |on |ona |wam |u was |naprawde |w ogole |wszystko |juz |jeszcze |nadal |dobrze |nie )*(?:dziala|dzialaja|zadziala|dzialaloby|funkcjonuje|sprawdzi sie|jest mozliwe|da sie|mozna|potraficie|umiecie|dacie rade)(?: to| w ogole| dobrze| naprawde| u was| normalnie| juz)?|dziala to jakos|does it work|is it possible)$/.test(q)) return clarifySubject(state);
    if (/zapisuj\w* (?:czat|rozmow|wiadomosc)|histori\w* (?:czatu|rozmow)|czy (?:ten )?czat .*zapis/.test(q)) return chatPrivacy();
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
    if ((locating.test(q) && ['form', 'form-purpose', 'unknown', 'contact', 'issue'].includes(state.intent)) ||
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
    if (decision.test(q) || /co (?:mi )?daj\w* (?:wdrozenie|agent|automatyzacja)|ma (?:w ogole )?sens\b|jak (?:to )?(?:policzyc|wylicz\w*|oblicz\w*|liczycie)(?: oszczednosci)?$/.test(q) || (context === 'savings' && (follow || locating.test(q) || /abonament|licencj|jak uzyc|co wpisac/.test(q)))) return explainSavings(q, state);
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
    if (priceOnly.test(q) && quoteKeys.includes(context) && !/abonament/.test(q)) {
      if (state.intent === 'price') {
        return { ...result(context, copy('Nie mam konkretnej kwoty dla tego projektu. Po bezpłatnej rozmowie zespół przygotuje wycenę. Wystarczy opisać, czego potrzebujesz.',
          'I don’t have a specific price for this project. The team can prepare a quote after a free consultation.')),
          intent: 'quote-details', handoff: true, options: [] };
      }
      return priced(context);
    }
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
      if ((person === 'tomasz' && /sms|kalendar|rezer|termin|weekend|swiet/.test(q)) || (!person && /sms/.test(q))) return phoneDetail(q);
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
  // Only routing labels and a short counter pass to the next turn.
  return (message, previous) => {
    const state = typeof previous === 'string' ? { key: previous } : previous || {};
    const q = norm(message);
    let reply = answer(message, state);
    if (reply === unknown && state.intent === 'unknown' && state.step === 1) reply = english ? clarify(state) : chooseTask(state);
    if (reply === unknown) {
      const repeat = state.intent === 'unknown';
      reply = {
        intent: 'unknown', handoff: true, topic: state.topic, step: repeat ? 1 : 0,
        text: repeat ? copy('Spróbujmy od konkretu. Co dziś zabiera Ci najwięcej czasu? Możesz też wybrać przykład poniżej.',
          'Choose a topic below or send the team your specific question using the form.')
          : copy('Co dokładnie chcesz ustalić? Mogę podpowiedzieć, co znajdziesz na stronie. Inne sprawy możemy omówić na bezpłatnym spotkaniu online.',
            'I couldn’t find this on the HANDYBIZ website. We can discuss your business needs in a free online meeting. Use the form below.'),
        options: repeat ? (english ? options : taskChoices) : [copy('Poznaj ofertę', 'Services'), name('savings')]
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
      state: { key: reply.key, intent, topic: reply.topic, step: reply.step, task: reply.task }
    };
  };
}
