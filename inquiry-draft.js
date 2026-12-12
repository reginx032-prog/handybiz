(() => {
  const topics = {
    'agent-ai': {
      pl: 'chcielibyśmy zobaczyć, jak agent AI może pomóc w pracy naszego zespołu.',
      en: 'We would like to see how an AI agent could help our team.'
    },
    systemy: {
      pl: 'chcielibyśmy porozmawiać o systemie ERP lub CRM dopasowanym do naszej firmy.',
      en: 'We would like to discuss a custom ERP or CRM for our business.'
    },
    automatyzacja: {
      pl: 'chcielibyśmy dowiedzieć się, które zadania w naszej firmie można zautomatyzować.',
      en: 'We would like to find out which tasks we could automate.'
    },
    'strona-www': {
      pl: 'chcielibyśmy porozmawiać o stworzeniu strony internetowej dla naszej firmy.',
      en: 'We would like to discuss building a website for our business.'
    },
    sklep: {
      pl: 'chcielibyśmy porozmawiać o uruchomieniu sklepu internetowego.',
      en: 'We would like to discuss launching an online store.'
    },
    partner: {
      pl: 'chcielibyśmy dowiedzieć się więcej o stałym wsparciu biznesowym dla naszej firmy.',
      en: 'We would like to learn more about ongoing support for our business.'
    },
    marketing: {
      pl: 'chcielibyśmy porozmawiać o tym, jak dotrzeć z naszą ofertą do nowych klientów.',
      en: 'We would like to discuss how to reach new customers.'
    },
    aplikacja: {
      pl: 'chcielibyśmy dowiedzieć się więcej o budowie aplikacji lub systemu dla naszej firmy.',
      en: 'We would like to learn more about building an app or a system for our business.'
    },
    sprzedaz: {
      pl: 'chcielibyśmy porozmawiać o tym, jak usprawnić sprzedaż w naszej firmie.',
      en: 'We would like to discuss how to improve our sales process.'
    },
    diagnoza: {
      pl: 'chcielibyśmy ustalić, co spowalnia pracę w naszej firmie i od czego zacząć zmiany.',
      en: 'We would like to find out what slows our team down and what we could improve first.'
    },
    'nie-wiem': {
      pl: 'chcielibyśmy opowiedzieć o potrzebach naszej firmy i wspólnie ustalić, od czego zacząć.',
      en: 'We would like to discuss our needs and work out where to start.'
    },
    inne: {
      pl: 'chcielibyśmy omówić sprawę, której nie ma na liście tematów.',
      en: 'We would like to discuss a topic that is not on the list.'
    }
  };

  const agents = new Map([
    ['jan', { label: 'Jan', inquiry: 'agenta Jana' }],
    ['magda', { label: 'Magda', inquiry: 'agentkę Magdę' }],
    ['tomasz', { label: 'Tomasz', inquiry: 'agenta Tomasza' }],
    ['juliusz', { label: 'Juliusz', inquiry: 'agenta Juliusza' }],
    ['ewa', { label: 'Ewa', inquiry: 'agentkę Ewę' }],
    ['wlasny', { label: 'Spersonalizowany agent AI', inquiry: 'własnego agenta AI', englishLabel: 'Custom AI agent' }]
  ]);
  const params = new URLSearchParams(location.search);
  const selectedAgent = agents.get(params.get('agent'));

  for (const form of document.querySelectorAll('form[data-inquiry-form]')) {
    const { topic, message, email, phone } = form.elements;
    const agentSelection = document.getElementById('contact-agent-selection');
    const compareSystem = form.id === 'consultation-form' && params.get('porownanie') === 'system';
    let lastDraft = '';

    function updateDraft(event) {
      const lang = document.documentElement.lang === 'en' ? 'en' : 'pl';
      const en = lang === 'en';
      const agent = topic.value === 'agent-ai' ? selectedAgent : null;
      if (agentSelection) {
        agentSelection.hidden = !agent;
        if (agent) agentSelection.textContent = en ? `Topic: ${agent.englishLabel || agent.label}` : `Temat: ${agent.label}`;
      }

      // Only replace a generated draft, or an empty field when a topic is chosen.
      if (message.value !== lastDraft && !(event?.target === topic && !message.value.trim())) return;
      const template = topics[topic.value === 'aplikacje' ? 'aplikacja' : topic.value];
      if (!template) return;
      let inquiry = template[lang];
      if (agent) {
        inquiry = en
          ? `We would like to see ${agent.englishLabel ? 'a custom AI agent' : agent.label} in action.`
          : `chcielibyśmy zapytać o ${agent.inquiry} i zobaczyć, jak działa.`;
      } else if (compareSystem && topic.value === 'aplikacja') {
        inquiry = en
          ? 'We would like to compare our subscriptions with the cost of building and maintaining a custom system.'
          : 'chcielibyśmy porównać nasze opłaty za programy z kosztem budowy i utrzymania własnego systemu.';
      }

      const meeting = en ? 'Please contact us to arrange an online meeting.' : 'Prosimy o kontakt, żeby umówić spotkanie online.';
      const paragraphs = [en ? 'Hello,' : 'Dzień dobry,', `${inquiry} ${meeting}`];
      const contact = [];
      if (phone.value.trim()) contact.push(`${en ? 'Phone' : 'Telefon'}: ${phone.value.trim()}`);
      if (email.value.trim()) contact.push(`${en ? 'Email' : 'E-mail'}: ${email.value.trim()}`);
      if (contact.length) paragraphs.push(contact.join('\n'));
      lastDraft = paragraphs.join('\n\n');
      message.value = lastDraft;
    }

    if (selectedAgent && !topic.value) topic.value = 'agent-ai';
    if (compareSystem && !topic.value) topic.value = 'aplikacja';
    const requested = params.get('temat');
    if (form.classList.contains('contact-page__form') && !topic.value && Object.hasOwn(topics, requested)
        && Array.from(topic.options).some(option => option.value === requested)) {
      topic.value = requested;
    }
    topic.addEventListener('change', updateDraft);
    for (const field of [email, phone]) {
      field.addEventListener('input', updateDraft);
      field.addEventListener('change', updateDraft);
    }
    document.addEventListener('handybiz-language-change', updateDraft);
    window.addEventListener('pageshow', updateDraft);
    form.addEventListener('reset', () => {
      lastDraft = '';
      if (agentSelection) agentSelection.hidden = true;
    });
    updateDraft();
  }
})();
