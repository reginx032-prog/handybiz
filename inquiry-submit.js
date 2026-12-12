(() => {
  const copy = {
    pl: {
      emailRequired: 'Podaj adres e-mail, na który możemy odpisać.',
      emailFormat: 'Wpisz pełny adres e-mail ze znakiem @, np. jan@firma.pl.',
      emailDisposable: 'To adres jednorazowy. Podaj stały adres prywatny lub firmowy, na który możemy odpisać.',
      emailExample: 'To adres przykładowy. Podaj adres swojej skrzynki.',
      phone: 'Wpisz 9 cyfr polskiego numeru lub numer zagraniczny z kodem kraju. Numer nie może składać się z samych jednakowych cyfr.',
      captchaLoading: 'Poczekaj, aż załaduje się weryfikacja.',
      captchaRequired: 'Zaznacz pole hCaptcha przed wysłaniem wiadomości.',
      captchaExpired: 'Weryfikacja wygasła. Zaznacz pole hCaptcha ponownie.',
      captchaError: 'Nie udało się uruchomić weryfikacji. Spróbuj ponownie lub napisz do nas.',
      retry: 'Ponów weryfikację',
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
      captchaLoading: 'Please wait for verification to load.',
      captchaRequired: 'Check the hCaptcha box before sending your message.',
      captchaExpired: 'Verification expired. Please check the hCaptcha box again.',
      captchaError: 'Verification is unavailable. Try again or email us.',
      retry: 'Retry verification',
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

  // Load the SDK only when a visitor approaches the form. The URL is fixed by this policy.
  const sdkUrl = 'https://js.hcaptcha.com/1/api.js?render=explicit&recaptchacompat=off&onload=handybizCaptchaReady';
  const policy = window.trustedTypes?.createPolicy('handybiz-captcha', { createScriptURL: () => sdkUrl });

  function bindCaptcha(form, status, showStatus) {
    const box = form.querySelector('.inquiry-captcha');
    const dialog = document.getElementById('talk-dialog');
    const challenge = document.createElement('div');
    challenge.className = 'inquiry-challenge';
    challenge.hidden = true;
    dialog?.append(challenge);

    let widget;
    let loading = false;
    let ready = false;
    const size = () => box.clientWidth < 302 ? 'compact' : 'normal';
    const clearNotice = () => {
      if (status.dataset.state?.startsWith('captcha')) showStatus('');
    };
    function closeChallenge() {
      challenge.hidden = true;
    }
    function unavailable() {
      closeChallenge();
      box.dataset.error = '';
      showStatus('captchaError');
    }
    function removeWidget() {
      closeChallenge();
      if (widget != null) window.hcaptcha.remove(widget);
      widget = undefined;
    }
    function render() {
      if (!ready || widget != null || !box.clientWidth || box.hasAttribute('data-error')) return;
      box.dataset.size = size();
      const options = {
        sitekey: box.dataset.sitekey,
        theme: 'dark',
        size: box.dataset.size,
        hl: document.documentElement.lang === 'en' ? 'en' : 'pl',
        callback: () => { closeChallenge(); clearNotice(); },
        'expired-callback': () => showStatus('captchaExpired'),
        'chalexpired-callback': () => { closeChallenge(); showStatus('captchaExpired'); },
        'error-callback': unavailable,
      };
      if (dialog?.contains(form)) {
        options['challenge-container'] = challenge;
        options['open-callback'] = () => { challenge.hidden = false; };
        options['close-callback'] = closeChallenge;
      }
      try {
        widget = window.hcaptcha.render(box, options);
        if (widget == null) unavailable();
      } catch {
        unavailable();
      }
    }

    function start() {
      if (loading || box.hasAttribute('data-error')) return;
      if (ready) return render();
      loading = true;
      const script = document.createElement('script');
      const timer = setTimeout(fail, 15000);
      function fail() {
        clearTimeout(timer);
        loading = false;
        script.remove();
        unavailable();
      }
      window.handybizCaptchaReady = () => {
        clearTimeout(timer);
        loading = false;
        ready = true;
        delete box.dataset.error;
        clearNotice();
        render();
      };
      script.async = true;
      script.onerror = fail;
      script.src = policy ? policy.createScriptURL(sdkUrl) : sdkUrl;
      document.head.append(script);
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          observer.disconnect();
          start();
        }
      }, { rootMargin: '350px' });
      observer.observe(form);
    } else {
      start();
    }
    form.addEventListener('focusin', start, { once: true });
    // Reparenting an iframe reloads it. Dispose of the old widget before moving the form.
    form.addEventListener('handybiz-form-move', () => {
      removeWidget();
      queueMicrotask(start);
    });
    function refresh() {
      if (!ready || box.hasAttribute('data-error')) return;
      removeWidget();
      start();
    }
    document.addEventListener('handybiz-language-change', refresh);
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => {
        if (!box.clientWidth) return;
        if (widget == null) render();
        else if (size() !== box.dataset.size) refresh();
      }).observe(box);
    }
    return {
      retry() {
        delete box.dataset.error;
        clearNotice();
        removeWidget();
        start();
      },
      token() {
        if (box.hasAttribute('data-error')) {
          showStatus('captchaError');
          status.querySelector('button').focus();
          return '';
        }
        start();
        const response = widget != null && window.hcaptcha.getResponse(widget);
        if (!response) {
          if (status.dataset.state !== 'captchaExpired') showStatus(ready ? 'captchaRequired' : 'captchaLoading');
          box.scrollIntoView({ block: 'center' });
          box.querySelector('iframe')?.focus({ preventScroll: true });
          return '';
        }
        return response;
      },
      reset() {
        if (widget != null) window.hcaptcha.reset(widget);
      },
    };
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
      if (state === 'captchaError') {
        const retry = document.createElement('button');
        retry.className = 'captcha-retry';
        retry.type = 'button';
        retry.textContent = messages().retry;
        retry.addEventListener('click', () => captcha.retry());
        status.append(retry);
      }
      if (state === 'failed' || state === 'captchaError') {
        const link = document.createElement('a');
        link.textContent = messages().emailLink;
        link.href = emailDraft(form);
        status.append(document.createElement('br'), link);
      }
    }

    function updateStatusOnEdit() {
      if (status.dataset.state === 'sent') showStatus('');
      const link = status.querySelector('a');
      if (link) link.href = emailDraft(form);
    }

    form.addEventListener('input', updateStatusOnEdit);
    form.addEventListener('change', updateStatusOnEdit);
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
      const token = captcha.token();
      if (!token) return;
      const data = new FormData(form);
      data.set('h-captcha-response', token);
      data.set('topic', form.elements.topic.selectedOptions[0].textContent.trim());
      button.disabled = true;
      button.setAttribute('aria-busy', 'true');
      showStatus('sending');
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 20000);
      try {
        if (!data.get('access_key')) throw new Error('Missing form ID');
        const response = await fetch(form.action, {
          method: 'POST',
          credentials: 'omit',
          redirect: 'error',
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
        captcha.reset();
      }
    });
    // Validate the current values, including autofill, before reporting native field errors.
    form.noValidate = true;
    const captcha = bindCaptcha(form, status, showStatus);
    button.disabled = false;
  }
})();
