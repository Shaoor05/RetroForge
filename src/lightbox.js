import './lightbox.css';

export function initLightbox(selector = '.expanded-photo-plate img, .dossier-photo-plate img, .dialog-photo-wrap img, .bench-photo-frame img') {
  let overlay = document.querySelector('.rf-lightbox-backdrop');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'rf-lightbox-backdrop';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Enlarged image viewer');
    overlay.innerHTML = `
      <div class="rf-lightbox-frame">
        <button class="rf-lightbox-close" type="button" aria-label="Close enlarged image">×</button>
        <button class="rf-lightbox-nav rf-lightbox-prev" type="button" aria-label="Previous image">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>
        </button>
        <div class="rf-lightbox-stage">
          <img class="rf-lightbox-img" src="" alt="" />
        </div>
        <button class="rf-lightbox-nav rf-lightbox-next" type="button" aria-label="Next image">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </button>
        <div class="rf-lightbox-meta">
          <p class="rf-lightbox-caption"></p>
          <span class="rf-lightbox-counter"></span>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  const imgEl = overlay.querySelector('.rf-lightbox-img');
  const captionEl = overlay.querySelector('.rf-lightbox-caption');
  const counterEl = overlay.querySelector('.rf-lightbox-counter');
  const closeBtn = overlay.querySelector('.rf-lightbox-close');
  const prevBtn = overlay.querySelector('.rf-lightbox-prev');
  const nextBtn = overlay.querySelector('.rf-lightbox-next');

  let gallery = [];
  let currentIndex = 0;

  function renderCurrent() {
    const item = gallery[currentIndex];
    if (!item) return;
    imgEl.src = item.src;
    imgEl.alt = item.alt || '';
    imgEl.classList.toggle('is-bw', item.isBw);
    captionEl.textContent = item.caption || item.alt || '';
    counterEl.textContent = gallery.length > 1 ? `${String(currentIndex + 1).padStart(2, '0')} / ${String(gallery.length).padStart(2, '0')}` : '';
    const multi = gallery.length > 1;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;
  }

  function open(targetImg) {
    const scope =
      targetImg.closest('.expanded-photo-gallery, .dialog-photo-grid, .dossier-photo-grid') ||
      document;
    const nodes = Array.from(scope.querySelectorAll('img')).filter(el => el.matches(selector));
    gallery = (nodes.length ? nodes : [targetImg]).map(el => {
      const fig = el.closest('figure');
      const cap = fig?.querySelector('figcaption')?.textContent?.trim() || el.alt || '';
      return {
        src: el.currentSrc || el.src,
        alt: el.alt || '',
        caption: cap,
        isBw: el.classList.contains('img-bw'),
      };
    });
    currentIndex = Math.max(0, nodes.indexOf(targetImg));
    renderCurrent();
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function step(delta) {
    if (gallery.length < 2) return;
    currentIndex = (currentIndex + delta + gallery.length) % gallery.length;
    renderCurrent();
  }

  if (!overlay.dataset.bound) {
    overlay.dataset.bound = 'true';
    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', e => {
      e.stopPropagation();
      step(-1);
    });
    nextBtn.addEventListener('click', e => {
      e.stopPropagation();
      step(1);
    });
    overlay.addEventListener('click', e => {
      if (e.target === overlay) close();
    });
    document.addEventListener('keydown', e => {
      if (!overlay.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  // Event delegation handles dynamically rendered modal images too!
  document.addEventListener('click', e => {
    const img = e.target.closest(selector);
    if (!img) return;
    e.stopPropagation();
    open(img);
  });

  // Mark currently matching images with zoom cursor
  document.querySelectorAll(selector).forEach(el => el.classList.add('rf-zoomable'));
  const mo = new MutationObserver(() => {
    document.querySelectorAll(selector).forEach(el => el.classList.add('rf-zoomable'));
  });
  mo.observe(document.body, { childList: true, subtree: true });
}
