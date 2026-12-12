(() => {
  'use strict';

  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');
  const toast = document.getElementById('toast');
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
  }

  // Theme preference
  function setTheme(theme) {
    root.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch (_) {}
    if (themeToggle) {
      const next = theme === 'dark' ? 'light' : 'dark';
      themeToggle.setAttribute('aria-label', `Switch to ${next} theme`);
      themeToggle.setAttribute('title', `Switch to ${next} theme`);
    }
  }
  if (themeToggle) {
    setTheme(root.dataset.theme || 'light');
    themeToggle.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  }

  // Mobile navigation
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      nav.classList.toggle('is-open', !isOpen);
      document.body.classList.toggle('menu-open', !isOpen);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        nav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
      }
    });
  }

  // Scroll reading indicator
  const progressBar = document.querySelector('.reading-progress span');
  let scrollTicking = false;
  function updateScrollProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    scrollTicking = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateScrollProgress);
      scrollTicking = true;
    }
  }, { passive: true });
  updateScrollProgress();

  // Reveal sections as they enter the viewport
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // Image fallbacks: show the designed placeholder if the optional photos are absent.
  document.querySelectorAll('.portrait-frame, .about-image-wrap').forEach(frame => {
    const img = frame.querySelector('img');
    if (!img) return;
    const markLoaded = () => {
      if (img.naturalWidth > 0) frame.classList.add('image-loaded');
    };
    if (img.complete) markLoaded();
    img.addEventListener('load', markLoaded);
    img.addEventListener('error', () => {
      frame.classList.remove('image-loaded');
      img.style.display = 'none';
    });
  });

  // Project filters
  const filterButtons = document.querySelectorAll('.filter-button');
  const filterableProjects = document.querySelectorAll('[data-category]');
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      filterableProjects.forEach(project => {
        project.hidden = filter !== 'all' && project.dataset.category !== filter;
      });
    });
  });

  // Copy helpers
  async function copyText(text, successMessage) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        const copied = document.execCommand('copy');
        area.remove();
        if (!copied) throw new Error('Copy command was not available');
      }
      showToast(successMessage);
      return true;
    } catch (error) {
      showToast('Copy was unavailable in this browser. Please select the text manually.');
      return false;
    }
  }

  const email = 'shafayet.shadab@gmail.com';
  const copyEmailButton = document.getElementById('copy-email');
  if (copyEmailButton) {
    copyEmailButton.addEventListener('click', async () => {
      const ok = await copyText(email, 'Email address copied.');
      const status = document.getElementById('email-copy-status');
      if (status) status.textContent = ok ? 'Email address copied.' : 'Copy failed. Please copy the email address manually.';
    });
  }

  const citationButton = document.getElementById('copy-citation');
  if (citationButton) {
    citationButton.addEventListener('click', async () => {
      const citation = document.getElementById('citation-text');
      if (!citation) return;
      const ok = await copyText(citation.innerText, 'Dataset citation copied.');
      const status = document.getElementById('copy-status');
      if (status) status.textContent = ok ? 'Citation copied to clipboard.' : 'Copy failed. Select the citation text to copy it.';
    });
  }

  // Keep the footer year current.
  const year = document.getElementById('current-year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Contact form uses the existing FormSubmit endpoint from the supplied portfolio.
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', event => {
      const note = document.getElementById('form-note');
      const honeypot = form.querySelector('[name="_honey"]');
      if (honeypot && honeypot.value.trim()) {
        event.preventDefault();
        return;
      }
      if (!form.reportValidity()) {
        event.preventDefault();
        return;
      }
      if (note) note.textContent = 'Opening the secure form submission service…';
      // Native POST submission is intentionally retained as the fallback and avoids
      // depending on a client-side API response format.
    });
  }
})();
