(() => {
  const copy = {
    pl: {
      emailRequired: 'Podaj adres e-mail, na który możemy odpisać.',
      emailFormat: 'Wpisz pełny adres e-mail ze znakiem @, np. jan@firma.pl.',
      emailDisposable: 'To adres jednorazowy. Podaj stały adres prywatny lub firmowy, na który możemy odpisać.',
      emailExample: 'To adres przykładowy. Podaj adres swojej skrzynki.',
      phone: 'Wpisz 9 cyfr polskiego numeru lub numer zagraniczny z kodem kraju. Numer nie może składać się z samych jednakowych cyfr.',
      sending: 'Wysyłanie wiadomości…',
      sent: 'Dziękujemy za wiadomość. Odezwiemy się do Ciebie.',
      failed: 'Nie udało się potwierdzić wysyłki. Twoje zgłoszenie jest nadal w formularzu.',
      emailLink: 'Otwórz wiadomość do hello@handybiz.pl w swojej poczcie',
    },
    en: {
      emailRequired: 'Enter an email address where we can reply to you.',
      emailFormat: 'Enter a complete email address with an @ sign, such as jane@company.com.',
      emailDisposable: 'This is a temporary email address. Enter a permanent personal or work address where we can reply.',
      emailExample: 'This is an example address. Enter your own email address.',
      phone: 'Enter a 9-digit Polish number or include the country code for an international number. The number cannot consist of one repeated digit.',
      sending: 'Sending your message…',
      sent: 'Thank you for your message. We’ll get back to you.',
      failed: 'We could not confirm submission. Your message is still in the form.',
      emailLink: 'Open your email app to write to hello@handybiz.pl',
    },
  };
  const messages = () => document.documentElement.lang === 'en' ? copy.en : copy.pl;

  const reservedDomains = new Set(['example.com', 'example.org', 'example.net', 'example', 'invalid', 'localhost', 'test']);

  function emailError(field) {
    const validity = field.validity;
    if (validity.valueMissing) return messages().emailRequired;
    const [local, domain] = field.value.split('@');
    if (validity.typeMismatch || validity.patternMismatch || field.value.length > field.maxLength || local.length > 64) {
      return messages().emailFormat;
    }

    const labels = domain.toLowerCase().split('.');
    for (let i = 0; i < labels.length; i++) {
      const suffix = labels.slice(i).join('.');
      if (reservedDomains.has(suffix)) return messages().emailExample;
      if (inquiryDisposableDomains.has(suffix)) return messages().emailDisposable;
    }
    return '';
  }

  function bindValidation(field, error, getMessage) {
    function validate(reveal = !error.hidden) {
      const message = getMessage(field);
      field.setCustomValidity(message);
      if (!reveal) return;
      field.setAttribute('aria-invalid', String(Boolean(message)));
      error.hidden = !message;
      if (error.textContent !== message) error.textContent = message;
    }

    field.addEventListener('input', () => validate());
    field.addEventListener('blur', () => validate(true));
    field.addEventListener('invalid', () => validate(true));
    field.form.addEventListener('reset', () => {
      field.setCustomValidity('');
      field.removeAttribute('aria-invalid');
      error.hidden = true;
      error.textContent = '';
    });
    return validate;
  }

  function emailDraft(form) {
    const fields = form.elements;
    const body = [
      fields.message.value,
      fields.name.value,
      fields.company.value,
      fields.email.value,
      fields.phone.value,
    ].filter(Boolean).join('\r\n');
    const topic = fields.topic.selectedOptions[0].textContent.trim();
    return 'mailto:hello@handybiz.pl?subject=' + encodeURIComponent(fields.subject.value + ' | ' + topic) +
      '&body=' + encodeURIComponent(body);
  }

  for (const form of document.querySelectorAll('form[data-inquiry-form]')) {
    const validateEmail = bindValidation(form.elements.email, form.querySelector('[data-email-error]'), emailError);
    const validatePhone = bindValidation(form.elements.phone, form.querySelector('[data-phone-error]'), field =>
      field.validity.patternMismatch || field.validity.tooLong ? messages().phone : ''
    );
    const status = form.querySelector('[data-inquiry-status]');
    const button = form.querySelector('button[type="submit"]');

    function showStatus(state) {
      status.dataset.state = state;
      status.hidden = !state;
      status.textContent = state ? messages()[state] : '';
      if (state === 'failed') {
        const link = document.createElement('a');
        link.textContent = messages().emailLink;
        link.href = emailDraft(form);
        status.append(document.createElement('br'), link);
      }
    }

    function updateEmailLink() {
      const link = status.querySelector('a');
      if (link) link.href = emailDraft(form);
    }

    form.addEventListener('input', updateEmailLink);
    form.addEventListener('change', updateEmailLink);
    document.addEventListener('handybiz-language-change', () => {
      validateEmail();
      validatePhone();
      if (status.dataset.state) showStatus(status.dataset.state);
    });

    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (button.disabled) return;
      validateEmail();
      validatePhone();
      if (!form.reportValidity()) return;

      if (form.elements.botcheck.checked) return;
      const data = new FormData(form);
      data.set('topic', form.elements.topic.selectedOptions[0].textContent.trim());
      button.disabled = true;
      button.setAttribute('aria-busy', 'true');
      showStatus('sending');
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 20000);
      try {
        const config = await fetch(form.action, {
          cache: 'no-store',
          headers: { Accept: 'application/json' },
          signal: controller.signal,
        });
        if (!config.ok) throw new Error('Form configuration unavailable');
        const { formId } = await config.json();
        if (!formId) throw new Error('Missing form ID');
        data.set('access_key', formId);
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: JSON.stringify(Object.fromEntries(data)),
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          signal: controller.signal,
        });
        if (!response.ok || (await response.json()).success !== true) throw new Error('Submission not confirmed');
        form.reset();
        showStatus('sent');
      } catch {
        showStatus('failed');
      } finally {
        clearTimeout(timeout);
        button.disabled = false;
        button.removeAttribute('aria-busy');
      }
    });
    // Validate the current values, including autofill, before reporting native field errors.
    form.noValidate = true;
  }
})();
