(() => {
  const header = document.getElementById('site-header');

  // Header shadow once the page scrolls
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Mobile navigation
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (toggle && mobileNav) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
      mobileNav.hidden = !open;
    };
    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 820) setOpen(false);
    });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // Active navigation link
  const navLinks = document.querySelectorAll('[data-nav]');
  const sections = [...document.querySelectorAll('main section[id]')];
  if (navLinks.length && sections.length && 'IntersectionObserver' in window) {
    const setCurrent = (id) => {
      navLinks.forEach((link) => {
        if (link.dataset.nav === id) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach((section) => navObserver.observe(section));
    window.addEventListener('scroll', () => {
      if (window.scrollY < 120) navLinks.forEach((link) => link.removeAttribute('aria-current'));
    }, { passive: true });
  }

  // Certifications: show all / show only the latest three
  const certsToggle = document.getElementById('certs-toggle');
  const extraCerts = document.getElementById('more-certs');
  if (certsToggle && extraCerts) {
    const label = certsToggle.querySelector('.certs-toggle__label');
    const setExpanded = (open) => {
      certsToggle.setAttribute('aria-expanded', String(open));
      extraCerts.hidden = !open;
      if (label) label.textContent = open ? 'Mostra solo le ultime tre' : 'Visualizza tutte le certificazioni';
    };
    certsToggle.addEventListener('click', () => {
      setExpanded(certsToggle.getAttribute('aria-expanded') !== 'true');
    });
    setExpanded(false);
  }

  // Copy email
  const copyStatus = document.getElementById('copy-status');
  document.querySelectorAll('[data-copy]').forEach((button) => {
    const label = button.querySelector('.copy-btn__text');
    const original = label ? label.textContent : '';
    let timer;
    button.addEventListener('click', async () => {
      const text = button.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        try { document.execCommand('copy'); } catch { /* no-op */ }
        area.remove();
      }
      if (label) label.textContent = 'Copiata';
      button.classList.add('is-copied');
      if (copyStatus) copyStatus.textContent = 'Indirizzo email copiato negli appunti';
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (label) label.textContent = original;
        button.classList.remove('is-copied');
        if (copyStatus) copyStatus.textContent = '';
      }, 2400);
    });
  });
})();
