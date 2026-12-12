const siteTranslations = {
  ...handybizTranslations,
  "Partner biznesowy i support": "Business partner and support",
  "Oferta": "Services",
  "Strony i sklepy dopasowane do Twojej firmy.": "Websites and online stores tailored to your business.",
  "Wsparcie w projektach i rozwoju firmy.": "Support with projects and business growth.",
  "Narzędzia dopasowane do pracy Twojego zespołu.": "Tools tailored to the way your team works.",
  "Strategia, treści i kampanie dla Twojej marki.": "Strategy, content and campaigns for your brand.",
  "Raporty i panele danych": "Reports and dashboards",
  "Doradztwo i opieka": "Advice and support",
  "01 / Automatyzacja": "01 / Automation",
  "Twoja firma. Twoje miejsce w sieci.": "Your business. Your place online.",
  "Tworzymy strony firmowe i sklepy dopasowane do Twojej branży. Klient łatwo pozna ofertę, wyśle zapytanie lub kupi produkt. Możemy też przygotować czat, który odpowie na pytania i pomoże w wyborze.": "We build business websites and online stores tailored to your industry. Customers can explore your offer, send an inquiry or buy a product. We can also create a chat that answers questions and helps them choose.",
  "Partner, na którego możesz liczyć.": "A partner you can count on.",
  "Współpracujemy z firmami przy konkretnych projektach oraz na stałe. Poznajemy potrzeby Twojego zespołu, pomagamy wdrażać rozwiązania i zapewniamy wsparcie techniczne naszym obecnym klientom.": "We work with companies on individual projects and through ongoing partnerships. We learn what your team needs, help implement solutions and provide technical support to our existing clients.",
  "Proces współpracy": "How we work",
  "Prosty proces.": "Simple process.",
  "Realne efekty.": "Real results.",
  "Efekt współpracy": "Results",
  "Opisz swój problem lub wyzwanie (opcjonalnie)": "Describe your problem or challenge (optional)",
  "Poznajemy firmę, sytuację i aktualne blokady działania. Bez zobowiązań i bez presji.": "We get to know the company, the situation and current blockers. No obligation and no pressure.",
  "Spotkanie odbywa się online. Po umówieniu dostajesz link do rozmowy. Przygotuj mikrofon i pomyśl, co chcesz naprawić, usprawnić albo omówić.": "The meeting takes place online. After booking, you receive a link to the call. Prepare a microphone and think about what you want to fix, improve or discuss.",
  "Szukamy realnych blokad wzrostu, strat oraz błędów. Analizujemy sytuację bez zgadywania.": "We look for real growth blockers, losses and mistakes. We analyze the situation without guessing.",
  "Często diagnoza powstaje już podczas rozmowy. Przy trudniejszych tematach wracamy z nią po spotkaniu i sprawdzamy, co ma największy sens dla Twojej firmy.": "The diagnosis often takes shape during the conversation. For more complex topics, we return with it after the meeting and check what makes the most sense for your company.",
  "Przygotowujemy konkretny plan, zakres działań i jasną wycenę dopasowaną do skali projektu.": "We prepare a concrete plan, scope of work and clear quote matched to the scale of the project.",
  "Po rozmowie otrzymujesz prostą wycenę i proponowany zakres działań. Bez presji na decyzję od razu. Masz czas, żeby spokojnie ocenić współpracę.": "After the conversation, you receive a simple quote and proposed scope of work. No pressure to decide immediately. You have time to calmly assess the cooperation.",
  "Realizujemy ustalone działania i doprowadzamy projekt do końca bez odkładania.": "We carry out the agreed actions and bring the project to completion without delays.",
  "Po akceptacji przechodzimy do pracy. Tworzymy projekt, naprawiamy problem albo budujemy nowe rozwiązanie. Pokazujemy postęp i dowozimy efekt działający w praktyce.": "After approval, we get to work. We create the project, fix the problem or build a new solution. We show progress and deliver an outcome that works in practice.",
  "KONTAKT": "CONTACT",
  "NAPISZ DO NAS": "GET IN TOUCH",
  "o Twojej firmie.": "about your business.",
  "Masz pomysł, pytanie lub zadanie, które chcesz usprawnić? Opowiedz nam o nim. Wspólnie sprawdzimy, jak możemy Ci pomóc.": "Have an idea, a question or a task you want to improve? Tell us about it and we’ll explore how we can help.",
  "Wolisz napisać bezpośrednio?": "Prefer to email us directly?",
  "Pierwsza rozmowa jest bezpłatna i niezobowiązująca.": "Your first conversation is free and comes with no obligation.",
  "Jak możemy Ci pomóc?": "How can we help?",
  "Wypełnij formularz, a wrócimy do Ciebie z odpowiedzią.": "Fill in the form and we’ll get back to you.",
  "(opcjonalnie)": "(optional)",
  "Temat rozmowy": "Topic",
  "Aplikacja webowa lub mobilna": "Web or mobile app",
  "Inny temat": "Other",
  "Twoja wiadomość": "Your message",
  "Wyślij wiadomość": "Send message",
  "Wysyłając wiadomość, zapoznaj się z naszą": "By sending this message, please read our",
  "polityką prywatności": "privacy policy"
};

(() => {
  const originals = new WeakMap();
  const attributeOriginals = new WeakMap();
  const labelOriginals = new WeakMap();
  const buttons = document.querySelectorAll('[data-lang-option]');
  const labels = {
    'Wybierz język strony': 'Choose website language',
    'Menu nawigacyjne': 'Navigation menu',
    'HANDYBIZ, strona główna': 'HANDYBIZ homepage',
    'Dostępne usługi': 'Available services',
    'Nawigacja w stopce': 'Footer navigation',
    'HANDYBIZ na Facebooku': 'HANDYBIZ on Facebook',
    'HANDYBIZ na Instagramie': 'HANDYBIZ on Instagram'
  };
  const placeholders = {'Jan Kowalski':'John Smith','Nazwa firmy':'Company name','jan@firma.pl':'john@company.com','Wybierz temat, a przygotujemy treść wiadomości. Możesz też napisać własną.':'Choose a topic to get a draft, or write your own message.'};
  function setLanguage(lang) {
    const en = lang === 'en';
    document.documentElement.lang = en ? 'en' : 'pl';
    document.title = en ? 'Contact | HANDYBIZ' : 'Kontakt | HANDYBIZ';
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode, parent = node.parentElement;
      if (!parent || parent.closest('script, style, noscript, textarea')) continue;
      if (!originals.has(node)) originals.set(node, node.nodeValue);
      const original = originals.get(node), key = original.trim().replace(/\s+/g, ' ');
      const replacement = en && siteTranslations[key];
      node.nodeValue = replacement ? original.replace(/\S[\s\S]*\S|\S/, replacement) : original;
    }
    document.querySelectorAll('[placeholder]').forEach(element => {
      if (!attributeOriginals.has(element)) attributeOriginals.set(element, element.getAttribute('placeholder'));
      const original = attributeOriginals.get(element);
      element.setAttribute('placeholder', en && placeholders[original] ? placeholders[original] : original);
    });
    document.querySelectorAll('[aria-label]').forEach(element => {
      if (!labelOriginals.has(element)) labelOriginals.set(element, element.getAttribute('aria-label'));
      const original = labelOriginals.get(element);
      element.setAttribute('aria-label', en && labels[original] ? labels[original] : original);
    });
    buttons.forEach(button => {const active = button.dataset.langOption === (en ? 'en' : 'pl');button.classList.toggle('active', active);button.setAttribute('aria-pressed', String(active));});
    try { localStorage.setItem('handybiz-lang', en ? 'en' : 'pl'); } catch {}
    document.dispatchEvent(new Event('handybiz-language-change'));
  }
  buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.langOption)));
  let stored = 'pl'; try { stored = localStorage.getItem('handybiz-lang') || 'pl'; } catch {}
  setLanguage(stored);
})();
