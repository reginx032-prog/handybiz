(() => {
  const track = document.querySelector('.journal-track');
  const controls = document.querySelector('.journal-controls');
  const previous = controls.querySelector('[data-move="-1"]');
  const next = controls.querySelector('[data-move="1"]');
  const topic = document.querySelector('#journal-topic');
  const posts = document.querySelectorAll('.blog-list .post');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function updateControls() {
    const remaining = track.scrollWidth - track.clientWidth - track.scrollLeft;
    previous.disabled = track.scrollLeft <= 2;
    next.disabled = remaining <= 2;
  }

  function move(direction) {
    const bounds = track.getBoundingClientRect();
    const scale = bounds.width / track.clientWidth;
    const distances = Array.from(track.children, card =>
      (card.getBoundingClientRect().left - bounds.left) / scale
    );
    const distance = direction > 0
      ? distances.find(value => value > 2)
      : distances.reverse().find(value => value < -2);
    if (distance !== undefined) {
      track.scrollBy({left: distance, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
    }
  }

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', updateControls, {passive: true});
  track.addEventListener('keydown', event => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  });
  window.addEventListener('resize', updateControls);
  controls.hidden = false;
  updateControls();

  function filterPosts() {
    for (const post of posts) {
      post.hidden = topic.value !== '' && post.dataset.topic !== topic.value;
    }
  }

  topic.addEventListener('change', filterPosts);
  topic.closest('label').hidden = false;
  filterPosts();

  function openArticle(hash, focusHeading = false) {
    const post = document.getElementById(hash.slice(1));
    if (!post?.matches('.blog-list .post')) return;
    if (post.hidden) {
      topic.value = '';
      filterPosts();
    }
    post.open = true;
    if (focusHeading) post.querySelector('summary').focus({preventScroll: true});
    post.scrollIntoView({block: 'start', behavior: 'instant'});
  }

  track.addEventListener('click', event => {
    const link = event.target.closest('.journal-story');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    openArticle(link.hash, true);
  });
  window.addEventListener('hashchange', () => openArticle(location.hash));
  if (location.hash) openArticle(location.hash);
})();
