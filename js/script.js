/* =========================================================
   Prime Reforma & Pintura — JS
   - Menu hamburguer
   - Scroll suave (nativo via CSS + offset)
   - Header com sombra ao scroll
   - Destaque automático do menu (scroll spy)
   - Reveal on scroll (IntersectionObserver)
   - Comparador Antes/Depois (drag/touch)
   - Envio do formulário (WhatsApp)
   - Ano dinâmico no rodapé
   ========================================================= */
(function () {
  'use strict';
  /* ----- Ano dinâmico ----- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  /* ----- Header scrolled ----- */
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  /* ----- Menu hamburguer ----- */
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  hamburger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
  });
  // Fecha o menu ao clicar em qualquer link
  nav.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    })
  );
  /* ----- Scroll spy: destaca link do menu da seção visível ----- */
  const links = Array.from(document.querySelectorAll('.nav__link'));
  const sections = links
    .map(l => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  sections.forEach(s => spy.observe(s));
  /* ----- Reveal on scroll ----- */
  const reveals = document.querySelectorAll('.reveal');
  const revealer = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => revealer.observe(el));
  /* ----- Comparador Antes/Depois ----- */
  document.querySelectorAll('[data-compare]').forEach(initCompare);
  function initCompare(fig) {
    const wrap = fig.querySelector('.compare__wrap');
    const before = fig.querySelector('.compare__before-wrap');
    const handle = fig.querySelector('.compare__handle');
    let dragging = false;
    const setPos = (clientX) => {
      const rect = wrap.getBoundingClientRect();
      let x = ((clientX - rect.left) / rect.width) * 100;
      x = Math.max(0, Math.min(100, x));
      before.style.width = x + '%';
      handle.style.left = x + '%';
    };
    const start = (e) => { dragging = true; setPos(getX(e)); };
    const move = (e) => { if (!dragging) return; setPos(getX(e)); };
    const stop = () => { dragging = false; };
    const getX = (e) => e.touches ? e.touches[0].clientX : e.clientX;
    wrap.addEventListener('mousedown', start);
    wrap.addEventListener('touchstart', start, { passive: true });
    window.addEventListener('mousemove', move);
    window.addEventListener('touchmove', move, { passive: true });
    window.addEventListener('mouseup', stop);
    window.addEventListener('touchend', stop);
    // Click direto define posição
    wrap.addEventListener('click', (e) => setPos(getX(e)));
  }
  /* ----- Formulário: envia para WhatsApp ----- */
  const form = document.getElementById('form');
  const feedback = document.getElementById('feedback');
  const WHATSAPP_NUMBER = '5500000000000'; // Altere para o número real
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const nome = (data.get('nome') || '').toString().trim();
    const telefone = (data.get('telefone') || '').toString().trim();
    const cidade = (data.get('cidade') || '').toString().trim();
    const servico = (data.get('servico') || '').toString().trim();
    const mensagem = (data.get('mensagem') || '').toString().trim();
    if (!nome || !telefone || !cidade || !servico) {
      feedback.style.color = '#dc2626';
      feedback.textContent = 'Por favor, preencha todos os campos obrigatórios.';
      return;
    }
    const texto =
      `Olá! Gostaria de solicitar um orçamento.%0A%0A` +
      `*Nome:* ${encodeURIComponent(nome)}%0A` +
      `*Telefone:* ${encodeURIComponent(telefone)}%0A` +
      `*Cidade:* ${encodeURIComponent(cidade)}%0A` +
      `*Serviço:* ${encodeURIComponent(servico)}%0A` +
      (mensagem ? `*Mensagem:* ${encodeURIComponent(mensagem)}` : '');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${texto}`;
    window.open(url, '_blank', 'noopener');
    feedback.style.color = '#16a34a';
    feedback.textContent = 'Redirecionando para o WhatsApp...';
    form.reset();
  });
  /* ----- Scroll suave com offset do header fixo ----- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length <= 1) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
