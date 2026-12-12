const pageNav = document.querySelector('nav');

function toggleMob() {
  const menu = document.getElementById('mob-nav');
  menu.classList.toggle('open');
  document.querySelector('.burger')?.setAttribute('aria-expanded', String(menu.classList.contains('open')));
  if (pageNav) pageNav.classList.remove('nav-hidden');
}

function closeMob() {
  document.getElementById('mob-nav').classList.remove('open');
  document.querySelector('.burger')?.setAttribute('aria-expanded', 'false');
}

const mobileNav = document.getElementById('mob-nav');
let navScrollTicking = false;
let lastScrollY = window.scrollY;
pageNav?.classList.toggle('has-scrolled', lastScrollY > 24);

window.addEventListener('scroll', () => {
  if (!pageNav || navScrollTicking) return;
  navScrollTicking = true;
  requestAnimationFrame(() => {
    const currentScrollY = window.scrollY;
    pageNav.classList.toggle('has-scrolled', currentScrollY > 24);
    const navInteractionOpen =
      document.body.classList.contains('offer-preview-open') ||
      (mobileNav && mobileNav.classList.contains('open'));
    if (currentScrollY <= 24 || currentScrollY < lastScrollY || navInteractionOpen) {
      pageNav.classList.remove('nav-hidden');
    } else if (currentScrollY > lastScrollY && currentScrollY > pageNav.offsetHeight) {
      pageNav.classList.add('nav-hidden');
    }
    lastScrollY = currentScrollY;
    navScrollTicking = false;
  });
}, { passive: true });

const scrollItems = document.querySelectorAll('.scroll-in');
if ('IntersectionObserver' in window) {
  const scrollObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      scrollObserver.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -44px 0px' });

  scrollItems.forEach(item => scrollObserver.observe(item));
} else {
  scrollItems.forEach(item => item.classList.add('is-visible'));
}

// Keep the decorative paths dormant on phones, including after rotating the screen.
const desktopLines = window.matchMedia('(min-width: 961px)');
const aiScrollLine = document.querySelector('.ai-scroll-line');
const aiScrollPath = aiScrollLine ? aiScrollLine.querySelector('.ai-scroll-path') : null;
const contactLabel = document.querySelector('[data-scroll-line-target]');
const lineTarget = contactLabel || document.getElementById('faq');
if (aiScrollLine && aiScrollPath && lineTarget && !aiScrollLine.classList.contains('consultation-scroll-line')) {
  const lineLength = aiScrollPath.getTotalLength();
  const endCurve = aiScrollLine.querySelector('.agents-faq-curve, .cost-cta-curve');
  const endArrow = aiScrollLine.querySelector('.agents-faq-arrow, .cost-cta-arrow');
  // Keep the timing of the earlier waves independent of the moving endpoint.
  const originalCurveLength = endCurve ? endCurve.getTotalLength() : 0;
  const contactCurveStart = contactLabel && endCurve?.getPointAtLength(0);
  const markerEnd = aiScrollPath.getAttribute('data-marker-end');
  aiScrollLine.style.setProperty('--ai-line-length', lineLength);
  aiScrollPath.style.strokeDasharray = lineLength;
  aiScrollPath.style.strokeDashoffset = lineLength;
  if (markerEnd) aiScrollPath.setAttribute('marker-end', 'none');

  let start = 0;
  let distance = 1;
  let frame = 0;
  let lastProgress = -1;
  let lastTip = null;

  function measureLine() {
    if (!desktopLines.matches) return;
    const main = aiScrollLine.parentElement.getBoundingClientRect();
    const mainTop = main.top + window.scrollY;
    // Measure against the stationary panel edge, not its scroll-driven translation.
    const targetTop = (contactLabel ? main.bottom : lineTarget.getBoundingClientRect().top) + window.scrollY;
    const scale = aiScrollLine.currentCSSZoom || parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--site-ui-scale')) || 1;
    aiScrollLine.style.height = `${Math.max(1900, targetTop - mainTop + window.innerHeight * 1.04) / scale}px`;
    start = mainTop - window.innerHeight * 1.18;
    const finish = contactLabel
      ? Math.min(targetTop - window.innerHeight * .75, document.documentElement.scrollHeight - window.innerHeight - 1)
      : targetTop - window.innerHeight * .58;
    distance = Math.max(1, finish - start);
    queueDraw();
  }

  function queueDraw() {
    if (desktopLines.matches && !frame) frame = requestAnimationFrame(drawLine);
  }

  function alignContactArrow() {
    const svg = endCurve.ownerSVGElement;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const label = contactLabel.getBoundingClientRect();
    const sx = svg.viewBox.baseVal.width / rect.width;
    const sy = svg.viewBox.baseVal.height / rect.height;
    const x = (label.left + label.width / 2 - rect.left) * sx;
    const y = (label.top - 14 - rect.top) * sy;
    if (lastTip && lastTip.x === x && lastTip.y === y && lastTip.sx === sx && lastTip.sy === sy) return;
    lastTip = { x, y, sx, sy };
    // Use screen pixels for the tangent and head so adding tasks cannot stretch the arrow.
    const angle = Math.atan2(1, -3) * 180 / Math.PI;
    const startPoint = `M${contactCurveStart.x} ${contactCurveStart.y}`;
    endCurve.setAttribute('d', `${startPoint} C735 2940 ${x + 180 * sx} ${y - 60 * sy} ${x + 12 * sx} ${y - 4 * sy}`);
    endArrow.setAttribute('transform', `translate(${x} ${y}) scale(${sx} ${sy}) rotate(${angle})`);
  }

  function drawLine() {
    frame = 0;
    const progress = Math.min(1, Math.max(0, (window.scrollY - start) / distance));
    const drawn = (lineLength + originalCurveLength) * progress;
    if (contactCurveStart && drawn > lineLength) alignContactArrow();
    if (progress === lastProgress) return;
    lastProgress = progress;
    aiScrollPath.style.strokeDashoffset = Math.max(0, lineLength - drawn);
    if (endCurve && originalCurveLength) {
      const finalProgress = Math.max(0, (drawn - lineLength) / originalCurveLength);
      endCurve.style.strokeDashoffset = 1 - finalProgress;
      endCurve.style.visibility = finalProgress > 0 ? 'visible' : 'hidden';
      endArrow.setAttribute('visibility', progress === 1 ? 'visible' : 'hidden');
    }
    if (markerEnd) aiScrollPath.setAttribute('marker-end', progress > .9 ? markerEnd : 'none');
  }

  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measureLine);
    observer.observe(aiScrollLine.parentElement);
    observer.observe(lineTarget);
    const hero = document.querySelector('.page > header');
    if (hero) observer.observe(hero);
  }
  // Keyboard focus temporarily pauses the contact panel's entrance animation.
  const panel = contactLabel?.closest('.offer-ending');
  panel?.addEventListener('focusin', queueDraw);
  panel?.addEventListener('focusout', queueDraw);
  window.addEventListener('load', measureLine, { once: true });
  function syncScrollLine() {
    if (desktopLines.matches) {
      window.addEventListener('scroll', queueDraw, { passive: true });
      measureLine();
    } else {
      window.removeEventListener('scroll', queueDraw);
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }
  desktopLines.addEventListener('change', syncScrollLine);
  syncScrollLine();
  window.addEventListener('resize', measureLine);
}
