(function () {
  /* Scroll-triggered animations */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    document.querySelectorAll('.animate-on-scroll, .animate-scale-in, .hero-profile-wrap').forEach(function (el) {
      observer.observe(el);
    });
  } else {
    document.querySelectorAll('.animate-on-scroll, .animate-scale-in, .hero-profile-wrap').forEach(function (el) {
      el.classList.add('in-view');
    });
  }

  const form = document.getElementById('contactForm');
  const formError = document.getElementById('formError');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    formError.textContent = '';

    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const purpose = form.querySelector('#purpose');
    const terms = form.querySelector('#terms');

    let hasError = false;

    if (!name.value.trim()) {
      formError.textContent = 'Please enter your name.';
      hasError = true;
    } else if (!email.value.trim()) {
      formError.textContent = 'Please enter your email.';
      hasError = true;
    } else if (!purpose.value) {
      formError.textContent = 'Please select a purpose.';
      hasError = true;
    } else if (!terms.checked) {
      formError.textContent = 'Please accept the terms and conditions.';
      hasError = true;
    }

    if (hasError) return;

    // Success: show message (no backend - user can hook up later)
    formError.textContent = '';
    formError.style.color = '#059669';
    formError.textContent = 'Thanks! I\'ll get back to you soon.';
    form.reset();
  });
})();
