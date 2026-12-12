// Progressive enhancement only: the page reads fully without this file.
(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const root = document.documentElement;

  $('#year').textContent = new Date().getFullYear();

  // Theme, with a short cross-fade.
  $('#theme').addEventListener('click', () => {
    const dark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    root.classList.add('theming');
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
    setTimeout(() => root.classList.remove('theming'), 500);
  });

  const nav = $('#nav'), menu = $('#menu');
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.textContent = open ? 'Close' : 'Menu';
  };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
  });

  // Header border and reading-progress bar.
  const header = $('.top'), bar = $('.progress');
  let tick = false;
  const onScroll = () => {
    if (tick) return;
    tick = true;
    requestAnimationFrame(() => {
      const max = root.scrollHeight - innerHeight;
      bar.style.setProperty('--p', max > 0 ? Math.min(scrollY / max, 1) : 0);
      header.classList.toggle('scrolled', scrollY > 8);
      tick = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Current section in the navigation.
  const spy = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e) => {
      $$('#nav a').forEach((a) => a.hash === '#' + e.target.id
        ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  $$('main > section').forEach((s) => spy.observe(s));

  // Scroll reveals. If the observer is missing, show everything.
  const items = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add('in'));

  const text = {
    cnn: 'A convolutional network slides small filters across the leaf to pick up local texture and edges.',
    vit: 'A Vision Transformer cuts the image into patches and weighs how distant patches relate.',
    dense: 'DenseNet passes each layer’s features to all later layers, so early detail is reused.',
  };
  $$('.lenses button').forEach((b) => b.addEventListener('click', () => {
    $('.specimen').dataset.lens = b.dataset.lens;
    $$('.lenses button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    $('#lens-text').textContent = text[b.dataset.lens];
  }));

  const copy = (button, value) => {
    const original = button.textContent;
    const done = (msg) => {
      button.textContent = msg;
      setTimeout(() => { button.textContent = original; }, 2200);
    };
    (navigator.clipboard ? navigator.clipboard.writeText(value) : Promise.reject())
      .then(() => done('Copied'), () => done('Copy failed, select the text instead'));
  };
  $('#cite').addEventListener('click', (e) => copy(e.target, $('#cite-text').textContent.trim()));
  $('#copy-mail').addEventListener('click', (e) => copy(e.target, e.target.dataset.mail));

  // Contact form. Uses Web3Forms when a key is set, otherwise FormSubmit. Falls back to the visitor's email app.
  const form = $('#form'), status = $('#form-status');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) return;
    const key = form.dataset.key;
    const url = key ? 'https://api.web3forms.com/submit' : form.dataset.endpoint;
    const payload = key
      ? { access_key: key, subject: 'Portfolio message from ' + data.name, from_name: 'Portfolio', name: data.name, email: data.email, message: data.message }
      : { name: data.name, email: data.email, message: data.message, _subject: 'Message from your portfolio' };
    const button = form.querySelector('[type=submit]');
    button.disabled = true;
    status.textContent = 'Sending your message…';
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = await res.json();
      if (!res.ok || String(body.success) !== 'true') throw new Error(body.message);
      form.reset();
      status.textContent = 'Message sent. Thank you, I will reply by email.';
    } catch {
      const mail = `mailto:${form.dataset.mail}?subject=${encodeURIComponent('Portfolio message from ' + data.name)}&body=${encodeURIComponent(data.message + '\n\n' + data.name + '\n' + data.email)}`;
      status.innerHTML = 'The message did not send, and your text is still here. <a class="link">Send it from your email app instead</a>.';
      status.querySelector('a').href = mail;
    } finally {
      button.disabled = false;
    }
  });
})();
