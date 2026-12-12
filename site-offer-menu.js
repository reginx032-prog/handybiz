(() => {
  const trigger = document.querySelector('.nav-item-offer > a');
  const panel = document.getElementById('offer-menu');
  const mobile = document.getElementById('mob-nav');
  const burger = document.querySelector('.burger');
  if (!trigger || !panel || !mobile || !burger) return;
  const header = trigger.closest('nav');
  const firstLink = panel.querySelector('a');
  const lastControl = panel.querySelector('.offer-menu-calculator');
  document.body.append(panel);

  // Share the service names and destinations without mounting desktop media on phones.
  const menu = document.createElement('div');
  menu.className = 'mobile-menu';
  menu.setAttribute('role', 'navigation');
  menu.setAttribute('aria-label', burger.getAttribute('aria-label'));
  function addRow(className, ...children) {
    const row = document.createElement('div');
    row.className = className;
    row.append(...children);
    menu.append(row);
    return row;
  }
  const heading = addRow('mobile-menu-head', panel.querySelector('.offer-menu-heading p').textContent);
  const languages = header.id === 'navbar' && header.querySelector('.lang-switch');
  const shortScreen = window.matchMedia('(min-width: 560px) and (max-height: 360px)');
  for (const service of panel.querySelectorAll('a:not(.offer-menu-calculator)')) {
    const link = document.createElement('a');
    link.className = 'mobile-menu-service';
    link.href = service.getAttribute('href');
    link.textContent = (service.querySelector('strong') || service).textContent.trim();
    if (link.pathname === location.pathname) link.setAttribute('aria-current', 'page');
    menu.append(link);
  }
  const calculator = lastControl.cloneNode(false);
  calculator.textContent = 'Kalkulator oszczędności';
  addRow('mobile-menu-shortcuts', mobile.querySelector('a[href*="#realizacja"]'), calculator);
  const contact = mobile.querySelector('a[href="kontakt.html"]');
  contact.className = 'mob-nav-cta';
  menu.append(contact);
  const email = document.querySelector('.site-footer__email').cloneNode(true);
  const socials = document.querySelector('.site-footer__socials').cloneNode(true);
  addRow('mobile-menu-contact', email, socials);
  Array.from(menu.children).forEach((row, i) => row.style.setProperty('--menu-index', i));
  mobile.replaceChildren(menu);

  function setMobileOpen(open) {
    burger.setAttribute('aria-expanded', String(open));
    mobile.classList.toggle('open', open);
    document.documentElement.classList.toggle('mobile-menu-open', open);
    if (open) {
      header.classList.remove('nav-hidden');
      mobile.scrollTop = 0;
    }
  }
  burger.addEventListener('click', () => setMobileOpen(!mobile.classList.contains('open')));
  mobile.addEventListener('click', event => {
    if (event.target === mobile || event.target.closest('a[href]')) setMobileOpen(false);
  });
  document.addEventListener('focusin', event => {
    if (mobile.classList.contains('open') && !header.contains(event.target) && !mobile.contains(event.target)) {
      setMobileOpen(false);
    }
  });

  let closeTimer;
  let clickedOpen = false;
  function setOpen(open) {
    clearTimeout(closeTimer);
    trigger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('offer-preview-open', open);
    panel.inert = !open;
    if (open) header.classList.remove('nav-hidden');
    else clickedOpen = false;
  }
  function leave(event) {
    if (panel.contains(event.relatedTarget) || trigger.contains(event.relatedTarget)) return;
    if (event.type === 'pointerleave' && panel.contains(document.activeElement)) return;
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => setOpen(false), 120);
  }
  for (const element of [trigger, panel]) {
    element.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') setOpen(true);
    });
    element.addEventListener('pointerleave', leave);
    element.addEventListener('focusin', () => setOpen(true));
    element.addEventListener('focusout', leave);
  }
  trigger.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' || (event.key === 'Tab' && !event.shiftKey)) {
      event.preventDefault();
      setOpen(true);
      firstLink.focus();
    }
    if (event.key === ' ') { event.preventDefault(); trigger.click(); }
  });
  // Keep the tab order continuous after moving the panel outside the fixed header.
  panel.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    if (event.shiftKey && event.target === firstLink) {
      event.preventDefault();
      trigger.focus();
    } else if (!event.shiftKey && event.target === lastControl) {
      event.preventDefault();
      trigger.closest('li').nextElementSibling.querySelector('a').focus();
      setOpen(false);
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.classList.contains('open')) {
      setMobileOpen(false);
      burger.focus({ preventScroll: true });
      return;
    }
    if (event.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') {
      if (panel.contains(document.activeElement)) trigger.focus();
      setOpen(false);
    }
  });
  document.addEventListener('pointerdown', event => {
    if (!panel.contains(event.target) && !trigger.contains(event.target)) setOpen(false);
  });
  trigger.setAttribute('role', 'button');
  trigger.addEventListener('click', event => {
    event.preventDefault();
    clickedOpen = !clickedOpen;
    setOpen(clickedOpen);
  });
  function syncLayout() {
    const compact = burger.getClientRects().length > 0;
    if (compact) setOpen(false);
    else if (mobile.classList.contains('open')) setMobileOpen(false);
    if (languages) {
      const container = compact && !shortScreen.matches ? heading : header;
      if (languages.parentElement !== container) container.insertBefore(languages, container === header ? burger : null);
    }
  }
  syncLayout();
  window.addEventListener('resize', syncLayout);
})();
