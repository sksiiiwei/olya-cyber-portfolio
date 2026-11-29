(() => {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  const year = document.getElementById('year');
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  if (year) year.textContent = String(new Date().getFullYear());

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const closeMenu = () => {
    toggle.classList.remove('open');
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Открыть меню');
  };

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      const target = id ? document.querySelector(id) : null;
      if (!target) return;
      e.preventDefault();
      closeMenu();
      const top = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight + 2;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
      history.pushState(null, '', id);
    });
  });

  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 720 && menu.classList.contains('open')) {
      if (!menu.contains(e.target) && !toggle.contains(e.target)) closeMenu();
    }
  });

  const setActive = () => {
    let current = sections[0];
    const offset = header.offsetHeight + 120;
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= offset) current = section;
    });
    navLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${current.id}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  setActive();
  window.addEventListener('scroll', setActive, { passive: true });

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const fields = ['name', 'email', 'message'].map((id) => document.getElementById(id));

  const clearInvalid = (el) => el.classList.remove('invalid');
  fields.forEach((el) => el.addEventListener('input', () => clearInvalid(el)));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.className = 'form-status';
    status.textContent = '';
    fields.forEach(clearInvalid);

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name) {
      document.getElementById('name').classList.add('invalid');
      status.classList.add('error');
      status.textContent = 'Пожалуйста, укажите имя.';
      return;
    }
    if (!email || !emailPattern.test(email)) {
      document.getElementById('email').classList.add('invalid');
      status.classList.add('error');
      status.textContent = 'Введите корректный email: он должен содержать символ @ и домен.';
      return;
    }
    if (!message) {
      document.getElementById('message').classList.add('invalid');
      status.classList.add('error');
      status.textContent = 'Пожалуйста, напишите сообщение.';
      return;
    }

    const subject = encodeURIComponent('Сообщение с сайта-визитки');
    const body = encodeURIComponent(`Имя: ${name}\nEmail: ${email}\n\nСообщение:\n${message}`);
    status.classList.add('success');
    status.textContent = 'Сообщение проверено. Открываю почтовый клиент для отправки...';
    window.location.href = `mailto:olya.cyber@example.com?subject=${subject}&body=${body}`;
    form.reset();
  });
})();
