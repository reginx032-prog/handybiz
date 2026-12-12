const consultationContent = document.querySelector('.consultation-content');
const consultationLine = consultationContent.querySelector('.consultation-scroll-line');
const consultationPath = consultationLine.querySelector('.consultation-scroll-path');
const consultationArrowhead = consultationLine.querySelector('.consultation-arrowhead');
const consultationFaq = consultationContent.querySelector('.faq-layout');
const consultationFinal = consultationContent.querySelector('.consultation-final');
const consultationLabel = consultationFinal.querySelector('.eyebrow');
const reducedLineMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let lineEndY = 0;
let lineLength = 0;
let lineVisible = false;
let lineFrame = 0;

function sizeConsultationLine() {
  if (!desktopLines.matches) return;
  const bounds = consultationLine.getBoundingClientRect();
  if (!bounds.width) return;
  const width = consultationLine.clientWidth;
  const scale = width / bounds.width;
  const faq = consultationFaq.getBoundingClientRect();
  const faqBottom = (faq.bottom - bounds.top) * scale;
  const startX = Math.min(width * .045, (faq.left - bounds.left) * scale / 2);
  const rightMargin = (bounds.right - faq.right) * scale;
  const turnX = width - Math.min(width * .065, rightMargin / 2);
  const label = consultationLabel.getBoundingClientRect();
  const tipX = (label.left + label.width / 2 - bounds.left) * scale;
  const tipY = consultationFinal.offsetTop + consultationLabel.offsetTop - 20;
  const clearance = tipY - faqBottom;

  // Sweep behind the FAQ, then use the space below it to turn toward the contact heading.
  consultationPath.setAttribute('d', [
    `M ${startX} -6`,
    `C ${startX} ${faqBottom * .60}, ${turnX} ${faqBottom * .48}, ${turnX} ${faqBottom * .90}`,
    `C ${turnX} ${faqBottom + clearance * .60}, ${tipX} ${faqBottom + clearance * .22}, ${tipX} ${tipY - 32}`,
    `V ${tipY}`
  ].join(' '));
  lineLength = consultationPath.getTotalLength();
  consultationPath.style.strokeDasharray = String(lineLength);
  lineEndY = tipY / scale;
  queueConsultationLine();
}

function drawConsultationLine() {
  lineFrame = 0;
  if (!desktopLines.matches || !lineVisible || !lineLength) return;
  const viewport = window.innerHeight;
  const top = consultationLine.getBoundingClientRect().top;
  const progress = reducedLineMotion.matches ? 1 : Math.max(0, Math.min(1,
    (viewport * .85 - top) / (lineEndY + viewport * .25)
  ));
  const distance = lineLength * progress;
  const tip = consultationPath.getPointAtLength(distance);
  const behind = consultationPath.getPointAtLength(Math.max(0, distance - 1));
  const angle = Math.atan2(tip.y - behind.y, tip.x - behind.x) * 180 / Math.PI;
  // End the stroke inside the head, so its rounded cap cannot stick out past the point.
  consultationPath.style.strokeDashoffset = String(lineLength - Math.max(0, distance - 13));
  consultationArrowhead.setAttribute('transform', `translate(${tip.x} ${tip.y}) rotate(${angle})`);
  consultationLine.style.visibility = progress > 0 ? 'visible' : 'hidden';
}

function queueConsultationLine() {
  if (lineVisible && !lineFrame) lineFrame = requestAnimationFrame(drawConsultationLine);
}

if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    lineVisible = entry.isIntersecting;
    queueConsultationLine();
  }).observe(consultationContent);
} else {
  lineVisible = true;
}
if ('ResizeObserver' in window) new ResizeObserver(sizeConsultationLine).observe(consultationContent);
window.addEventListener('resize', sizeConsultationLine);
function syncConsultationLine() {
  if (desktopLines.matches) {
    window.addEventListener('scroll', queueConsultationLine, { passive: true });
    sizeConsultationLine();
  } else {
    window.removeEventListener('scroll', queueConsultationLine);
  }
}
desktopLines.addEventListener('change', syncConsultationLine);
reducedLineMotion.addEventListener('change', queueConsultationLine);
syncConsultationLine();
