(() => {
  const mobile = matchMedia('(max-width: 768px) and (prefers-reduced-motion: no-preference)');
  const scrollDriven = CSS.supports('animation-timeline: view()') &&
    CSS.supports('animation-range: cover 0% cover 26%');
  const selector = [
    ':is(.agent-profile-copy, .agents-profile__content, .agents-custom__content) > :is(p, h3, a)',
    '.agent-profile-list > li',
    ':is(.agents-profile__content, .agents-custom__content) > ul > li',
    '.agents-custom__points > div',
    '.benefits-heading',
    '.benefits-mobile-services > li',
  ].join(', ');
  let observer;

  // Browsers without view timelines use the same entrance as each row comes into view.
  function onIntersection(entries, source) {
    if (!mobile.matches || source !== observer) return;
    const orders = new Map();
    for (const { target, isIntersecting, boundingClientRect, rootBounds } of entries) {
      if (isIntersecting) {
        const group = target.closest('article, .agents-custom__content, .benefits-stage');
        const order = orders.get(group) || 0;
        orders.set(group, order + 1);
        target.style.setProperty('--entry-delay', order * 70 + 'ms');
        target.classList.add('mobile-reveal');
      } else if (rootBounds && boundingClientRect.top >= rootBounds.bottom) {
        target.classList.remove('mobile-reveal');
        target.style.removeProperty('--entry-delay');
      }
    }
  }

  function sync() {
    observer?.disconnect();
    if (!mobile.matches) {
      document.querySelectorAll('.mobile-reveal').forEach(item => {
        item.classList.remove('mobile-reveal');
        item.style.removeProperty('--entry-delay');
      });
      return;
    }
    const items = document.querySelectorAll(selector);
    if (scrollDriven) {
      items.forEach(item => item.classList.add('mobile-reveal'));
    } else if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(onIntersection);
      items.forEach(item => observer.observe(item));
    }
  }

  mobile.addEventListener('change', sync);
  if (mobile.matches) sync();
})();
