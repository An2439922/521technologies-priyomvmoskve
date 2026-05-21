// ── HEADER SCROLL ─────────────────────────────────
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// ── BURGER MENU ────────────────────────────────────
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ── TABS ───────────────────────────────────────────
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const target = tab.dataset.tab;
    document.querySelectorAll('.programs-grid').forEach(g => g.classList.add('hidden'));
    const el = document.getElementById('tab-content-' + target);
    if (el) {
      el.classList.remove('hidden');
      el.style.animation = 'fadeUp 0.4s ease both';
    }
  });
});

// ── SCROLL ANIMATIONS ──────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(
  '.audience-card, .program-card, .why-card, .about-img-wrap, .about-text'
).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ── FORM ───────────────────────────────────────────
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.querySelector('#name').value.trim();
  const phone = form.querySelector('#phone').value.trim();
  const emailInput = form.querySelector('#email');
  const email = emailInput ? emailInput.value.trim() : '';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isEmailValid = emailRegex.test(email);

  if (!name || !phone || !isEmailValid) {
    form.querySelector('#name').style.borderColor = name ? '' : 'var(--red)';
    form.querySelector('#phone').style.borderColor = phone ? '' : 'var(--red)';
    if (emailInput) emailInput.style.borderColor = isEmailValid ? '' : 'var(--red)';
    return;
  }
  submitBtn.textContent = 'Отправка...';
  submitBtn.disabled = true;
  setTimeout(() => {
    formSuccess.classList.remove('hidden');
    form.reset();
    submitBtn.textContent = 'Отправить заявку';
    submitBtn.disabled = false;
    setTimeout(() => formSuccess.classList.add('hidden'), 6000);
  }, 1200);
});

// ── SMOOTH NAV ACTIVE ──────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? '#fff' : '';
  });
});

// ── PREFILL FORM FROM PROGRAM CARDS ────────────────
document.querySelectorAll('.program-footer .btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.program-body');
    if (card) {
      const title = card.querySelector('h3');
      const messageEl = document.getElementById('message');
      if (title && messageEl) {
        // If there is already text, prepend or append? It's better to just set it or prepend if user hasn't typed much, 
        // but since this is usually clicked before typing, just setting value is fine.
        messageEl.value = `Здравствуйте! Меня интересует программа «${title.textContent.trim()}».\n`;
        // Optional: wait a tiny bit to scroll to form before focusing
        setTimeout(() => messageEl.focus(), 600);
      }
    }
  });
});
