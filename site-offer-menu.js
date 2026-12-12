(() => {
  const trigger = document.querySelector('.nav-item-offer > a');
  const panel = document.getElementById('offer-menu');
  const mobile = document.getElementById('mob-nav');
  if (!trigger || !panel || !mobile) return;
  document.querySelector('.burger')?.addEventListener('click', () => toggleMob());

  const content = panel.querySelector('.offer-menu-content');
  document.body.append(panel);
  const mobileContent = content.cloneNode(true);
  mobile.querySelector('.mobile-offer-fallback').replaceWith(mobileContent);
  mobile.addEventListener('click', event => {
    if (event.target.closest('a[href]')) closeMob();
  });

  const header = trigger.closest('nav');
  const firstLink = panel.querySelector('a');
  const lastControl = panel.querySelector('.offer-menu-calculator');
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
      closeMob();
      document.querySelector('.burger').focus();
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
  window.addEventListener('resize', () => {
    if (!trigger.getClientRects().length) setOpen(false);
  });
})();
