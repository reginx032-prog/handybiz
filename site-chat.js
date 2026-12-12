(() => {
  const button = document.getElementById('hb-chat-launch');
  const dialog = document.getElementById('hb-chat');
  if (!button || !dialog?.showModal) return;

  const get = selector => dialog.querySelector(selector);
  const close = get('.hb-close');
  const scroll = get('.hb-scroll');
  const log = get('.hb-log');
  const choices = get('.hb-choices');
  const form = get('.hb-composer');
  const field = get('input');
  const contact = get('.hb-contact');
  const viewport = window.visualViewport;
  let index;
  let answer;
  let previous;
  let english;
  let session = 0;
  let waiting = false;

  const copy = (pl, en) => english ? en : pl;
  const label = (element, text) => element.setAttribute('aria-label', text);
  function language() {
    answer = null;
    english = document.documentElement.lang === 'en';
    label(button, copy('Zapytaj o ofertę HANDYBIZ', 'Ask about HANDYBIZ services'));
    get('#hb-chat-title').textContent = copy('Asystent HANDYBIZ', 'HANDYBIZ assistant');
    get('#hb-chat-note').textContent = copy(
      'Nie zapisujemy rozmów. Asystent streszcza treści ze strony i odpowiada na podstawowe pytania.',
      'We don’t save chats. The assistant summarizes this website and answers basic questions.'
    );
    label(close, copy('Zamknij czat', 'Close chat'));
    get('.hb-greeting').textContent = copy('W czym mogę pomóc?', 'How can I help?');
    get('.hb-help').textContent = copy('Zapytaj o nasze usługi lub wybierz pytanie. Dane kontaktowe podaj dopiero w formularzu.',
      'Ask about our services or choose a question. Share contact details only in the contact form.');
    field.placeholder = copy('Napisz pytanie…', 'Ask a question…');
    label(field, copy('Twoje pytanie', 'Your question'));
    label(get('[type="submit"]'), copy('Wyślij pytanie', 'Send question'));
    label(log, copy('Rozmowa z asystentem', 'Conversation with the assistant'));
  }

  function loadIndex() {
    // No question or contact details are included in these static requests.
    index ??= Promise.all([
      import('./' + dialog.dataset.answers),
      fetch(dialog.dataset.knowledge).then(response => {
        if (!response.ok) throw new Error('Chat index unavailable');
        return response.json();
      })
    ]).catch(() => {
      index = null;
      return null;
    });
    return index;
  }

  function suggestions(items) {
    choices.replaceChildren();
    for (const text of items) {
      const item = document.createElement('button');
      item.type = 'button';
      item.textContent = text;
      item.addEventListener('click', () => ask(text));
      choices.append(item);
    }
  }

  function handoff(reply) {
    contact.hidden = Boolean(reply?.quiet);
    contact.href = 'kontakt.html?temat=' + encodeURIComponent(reply?.topic || 'inne') + '#contact-form';
    contact.textContent = reply?.handoff
      ? copy('Przejdź do formularza kontaktowego', 'Open the contact form')
      : copy('Umów bezpłatną rozmowę', 'Request a free consultation');
  }

  function message(text, user, reply) {
    const row = document.createElement('div');
    row.className = user ? 'hb-question' : 'hb-answer';
    const speaker = document.createElement('span');
    speaker.className = 'hb-reader';
    speaker.textContent = user ? copy('Ty. ', 'You. ') : copy('Asystent. ', 'Assistant. ');
    row.append(speaker);
    const email = 'hello@handybiz.pl';
    const at = user ? -1 : text.indexOf(email);
    if (at === -1) row.append(text);
    else {
      const link = document.createElement('a');
      link.className = 'hb-email';
      link.href = 'mailto:' + email;
      link.textContent = email;
      row.append(text.slice(0, at), link, text.slice(at + email.length));
    }
    const links = [reply?.calculator, reply?.key !== 'contact' && reply];
    for (const link of links) {
      if (!link?.url) continue;
      const source = document.createElement('a');
      source.href = link.url;
      source.textContent = link.label;
      row.append(source);
    }
    log.append(row);
    return row;
  }

  async function ask(question) {
    if (!question.trim() || waiting) return;
    waiting = true;
    const current = session;
    const typed = document.activeElement === field;
    if (!typed) close.focus({ preventScroll: true });
    const text = question.trim();
    if (typed || text === field.value.trim()) field.value = '';
    get('.hb-start').hidden = true;
    choices.replaceChildren();
    const row = message(text, true);
    scroll.scrollTop = scroll.scrollHeight;
    log.setAttribute('aria-busy', 'true');
    const data = await loadIndex();
    if (session !== current || !dialog.open) return;
    if (data) answer ??= data[0].createAssistant(data[1], english);
    const reply = answer ? answer(text, previous) : {
      text: copy('Nie udało się wczytać oferty. Spróbuj ponownie lub napisz do nas przez formularz.',
        'The service information is unavailable. Try again or use the contact form.'), handoff: true
    };
    previous = reply.state;
    message(reply.text, false, reply);
    log.removeAttribute('aria-busy');
    handoff(reply);
    if (reply.options) suggestions(reply.options);
    waiting = false;
    if (typed || matchMedia('(pointer: fine)').matches) field.focus({ preventScroll: true });
    scroll.scrollTop = row.offsetTop;
  }

  function fitKeyboard() {
    if (!viewport) return;
    dialog.style.setProperty('--chat-height', viewport.height + 'px');
    dialog.style.setProperty('--chat-top', viewport.offsetTop + 'px');
  }
  const interactive = document.querySelector('[data-inquiry-form], #cost-fields');
  if (interactive && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      button.classList.toggle('hb-over-fields', entry.isIntersecting);
    }).observe(interactive);
  }
  button.addEventListener('click', () => {
    previous = undefined;
    waiting = false;
    field.value = '';
    log.replaceChildren();
    log.removeAttribute('aria-busy');
    get('.hb-start').hidden = false;
    handoff();
    suggestions(english ? ['What do you offer?', 'How much does an AI agent cost?', 'How can I estimate savings?', 'Is the first consultation free?']
      : ['Jakie usługi oferujecie?', 'Ile kosztuje agent AI?', 'Jak obliczyć oszczędności?', 'Jak wygląda pierwsza konsultacja?']);
    button.setAttribute('aria-expanded', 'true');
    fitKeyboard();
    dialog.showModal();
    scroll.scrollTop = 0;
    viewport?.addEventListener('resize', fitKeyboard);
    viewport?.addEventListener('scroll', fitKeyboard);
    if (matchMedia('(pointer: fine)').matches) field.focus({ preventScroll: true });
    loadIndex();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    ask(field.value);
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target.closest('a')) dialog.close();
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    session++;
    viewport?.removeEventListener('resize', fitKeyboard);
    viewport?.removeEventListener('scroll', fitKeyboard);
    log.replaceChildren();
    previous = undefined;
    field.value = '';
    button.setAttribute('aria-expanded', 'false');
    button.focus({ preventScroll: true });
  });
  language();
  document.addEventListener('handybiz-language-change', language);

  // The home page uses a section for the hero, other pages use a header.
  const hero = document.querySelector('h1')?.closest('section, header');
  if (!hero) {
    button.hidden = false;
  } else if ('IntersectionObserver' in window) {
    // At the viewport edge isIntersecting can still be true with zero visible area.
    new IntersectionObserver(([entry]) => {
      button.hidden = entry.boundingClientRect.bottom > 0;
    }, { threshold: Number.EPSILON }).observe(hero);
  } else {
    function syncLauncher() {
      const hidden = hero.getBoundingClientRect().bottom > 0;
      if (button.hidden !== hidden) button.hidden = hidden;
    }
    window.addEventListener('scroll', syncLauncher, { passive: true });
    window.addEventListener('resize', syncLauncher);
    syncLauncher();
  }
})();
