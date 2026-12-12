function endOfferPreview(card) {
  const preview = card.dataset.hoverPreview;
  if (!preview) return;

  delete card.dataset.hoverPreview;
  if (preview === 'temporary') card.open = false;
}

for (const card of document.querySelectorAll('.web-offer__layer > details')) {
  card.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse' || event.buttons) return;
    card.dataset.hoverPreview = card.open ? 'already-open' : 'temporary';
    card.open = true;
  });
  card.addEventListener('pointerleave', () => endOfferPreview(card));
  card.addEventListener('focusin', () => {
    // When the keyboard takes focus, the native disclosure owns the open state.
    delete card.dataset.hoverPreview;
  });
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    document.querySelectorAll('.web-offer__stack details[data-hover-preview]').forEach(endOfferPreview);
  }
});

const webOffer = document.querySelector('.web-offer');
if (webOffer) {
  const measures = Array.from(webOffer.querySelectorAll('.web-offer__stack'), stack => {
    const measure = document.createElement('div');
    measure.className = 'web-offer__measure';
    measure.setAttribute('aria-hidden', 'true');
    measure.inert = true;
    for (const description of stack.querySelectorAll('details > p')) {
      const paragraph = document.createElement('p');
      paragraph.textContent = description.textContent;
      measure.append(paragraph);
    }
    stack.append(measure);
    return measure;
  });

  // Measure the copy independently of which card the visitor is reading.
  function sizeOfferCards() {
    const heights = measures.map(measure => parseFloat(getComputedStyle(measure).height));
    if (heights.length) {
      webOffer.style.setProperty('--offer-card-height', Math.ceil(Math.max(...heights)) + 'px');
    }
  }

  sizeOfferCards();
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(sizeOfferCards);
    measures.forEach(measure => observer.observe(measure));
  } else {
    window.addEventListener('resize', sizeOfferCards);
    document.fonts?.ready.then(sizeOfferCards);
  }
}
