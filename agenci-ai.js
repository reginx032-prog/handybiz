const curve = document.querySelector('.agents-faq-curve');
if (curve) {
  const arrow = document.querySelector('.agents-faq-arrow');
  const heading = document.getElementById('agents-faq-title');
  // Keep the original cubic's start and both control points. Only its last point moves.
  const coordinates = curve.getAttribute('d').split(' ');
  const originalControls = coordinates.slice(0, -2).join(' ');
  const lastControl = new DOMPoint(...coordinates.slice(-4, -2).map(Number));

  function alignFaqArrow() {
    if (!desktopLines.matches) return;
    const matrix = curve.getScreenCTM();
    if (!matrix || !curve.ownerSVGElement.getBoundingClientRect().width) return;
    const rect = heading.getBoundingClientRect();
    const tip = new DOMPoint(rect.left + rect.width / 2, rect.top - 20);
    const control = lastControl.matrixTransform(matrix);
    const angle = Math.atan2(tip.y - control.y, tip.x - control.x);
    const inverse = matrix.inverse();
    const svgTip = tip.matrixTransform(inverse);
    // The stroke ends inside the arrowhead, following the curve's final tangent.
    const end = new DOMPoint(tip.x - 12 * Math.cos(angle), tip.y - 12 * Math.sin(angle)).matrixTransform(inverse);
    curve.setAttribute('d', `${originalControls} ${end.x} ${end.y}`);
    arrow.setAttribute('transform', `translate(${svgTip.x} ${svgTip.y}) scale(${inverse.a} ${inverse.d}) rotate(${angle * 180 / Math.PI})`);
  }

  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(alignFaqArrow);
    for (const element of [curve.ownerSVGElement, heading, heading.closest('main')]) observer.observe(element);
  }
  window.addEventListener('resize', alignFaqArrow);
  alignFaqArrow();
}
