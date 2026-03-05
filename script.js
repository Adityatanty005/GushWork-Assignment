// Sticky header behaviour
(function () {
  const stickyHeader = document.querySelector('.sticky-header');
  const heroSection = document.querySelector('.hero-section');

  if (!stickyHeader) return;

  let lastScrollY = window.scrollY;

  function handleStickyHeader() {
    const scrollY = window.scrollY;
    // Show sticky header only after user passes part of hero area.
    const triggerPoint = heroSection
      ? heroSection.offsetTop + heroSection.offsetHeight * 0.35
      : window.innerHeight;

    const scrollingDown = scrollY > lastScrollY;
    const shouldShow = scrollY > triggerPoint && scrollingDown;

    stickyHeader.classList.toggle('show', shouldShow);
    lastScrollY = scrollY;
  }

  window.addEventListener('scroll', handleStickyHeader, { passive: true });
  window.addEventListener('resize', handleStickyHeader);

  handleStickyHeader();
})();

// Hero image carousel + thumbnails
(function () {
  const carousel = document.querySelector('.hero-section .carousel');
  if (!carousel) return;

  const images = Array.from(
    carousel.querySelectorAll('.carousel-images img')
  );
  if (!images.length) return;

  const leftArrow = carousel.querySelector('.carousel-arrow.left');
  const rightArrow = carousel.querySelector('.carousel-arrow.right');
  const thumbs = Array.from(
    document.querySelectorAll('.thumb-row .thumb')
  );

  let currentIndex = 0;

  function showImage(index) {
    // Keep index in bounds for circular previous/next navigation.
    const total = images.length;
    currentIndex = ((index % total) + total) % total;

    images.forEach((img, i) => {
      img.classList.toggle('active', i === currentIndex);
    });

    thumbs.forEach((thumb, i) => {
      thumb.classList.toggle('active', i === currentIndex);
    });
  }

  function handleNext(step) {
    showImage(currentIndex + step);
  }

  if (leftArrow) {
    leftArrow.addEventListener('click', function () {
      handleNext(-1);
    });
  }

  if (rightArrow) {
    rightArrow.addEventListener('click', function () {
      handleNext(1);
    });
  }

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', function () {
      showImage(index);
    });
  });

  // Initialise
  showImage(0);
})();

// FAQ accordion behaviour
(function () {
  const faqItems = Array.from(
    document.querySelectorAll('.faq-item, .faq-items')
  );

  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', function () {
      const isOpen = item.classList.toggle('open');

      // Keep accordion behavior: one open answer at a time.
      if (isOpen) {
        faqItems.forEach((otherItem) => {
          if (otherItem !== item) {
            otherItem.classList.remove('open');
          }
        });
      }

    });
  });
})();

// Process section tabs
(function () {
  const tabsContainer = document.querySelector('.process-tabs');
  if (!tabsContainer) return;

  const tabs = Array.from(tabsContainer.querySelectorAll('button'));
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', function () {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
})();

// Applications cards horizontal scroll via arrows
(function () {
  const section = document.querySelector('.applications-section');
  if (!section) return;

  const track = section.querySelector('.app-cards');
  const prevBtn = section.querySelector('.app-arrow.left');
  const nextBtn = section.querySelector('.app-arrow.right');

  if (!track || !prevBtn || !nextBtn) return;

  const firstCard = track.querySelector('.app-card');
  const gap = 16;
  const scrollAmount = firstCard
    ? firstCard.getBoundingClientRect().width + gap
    : 320;

  function scrollByAmount(delta) {
    track.scrollBy({
      left: delta,
      behavior: 'smooth',
    });
  }

  prevBtn.addEventListener('click', function () {
    scrollByAmount(-scrollAmount);
  });

  nextBtn.addEventListener('click', function () {
    scrollByAmount(scrollAmount);
  });
})();

// Modal open/close behaviour
(function () {
  const triggerButtons = Array.from(
    document.querySelectorAll('[data-modal-open]')
  );
  const overlays = Array.from(document.querySelectorAll('.modal-overlay'));
  if (!triggerButtons.length || !overlays.length) return;

  let activeOverlay = null;

  function closeModal() {
    // Reset body scroll state when modal is dismissed.
    if (!activeOverlay) return;
    activeOverlay.classList.remove('show');
    activeOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    activeOverlay = null;
  }

  function openModal(type) {
    // Resolve modal target from button data attribute (e.g. "callback").
    const target = document.getElementById(`modal-${type}`);
    if (!target) return;
    overlays.forEach((overlay) => {
      overlay.classList.remove('show');
      overlay.setAttribute('aria-hidden', 'true');
    });
    target.classList.add('show');
    target.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    activeOverlay = target;
  }

  triggerButtons.forEach((button) => {
    button.addEventListener('click', function () {
      const type = button.getAttribute('data-modal-open');
      openModal(type);
    });
  });

  overlays.forEach((overlay) => {
    const closeButtons = overlay.querySelectorAll('[data-modal-close]');
    closeButtons.forEach((closeBtn) => {
      closeBtn.addEventListener('click', closeModal);
    });

    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) closeModal();
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeModal();
  });
})();
