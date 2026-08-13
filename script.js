// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: .15 });
revealEls.forEach(el => io.observe(el));

// Count-up stats
const counters = document.querySelectorAll('[data-count]');
const cIo = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const target = parseInt(el.dataset.count, 10);
      let cur = 0;
      const step = Math.max(1, Math.round(target / 40));
      const t = setInterval(() => {
        cur += step;
        if (cur >= target) { cur = target; clearInterval(t); }
        el.textContent = cur;
      }, 28);
      cIo.unobserve(el);
    }
  });
}, { threshold: .4 });
counters.forEach(el => cIo.observe(el));

// Tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.tab-panel');
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.querySelector(`.tab-panel[data-panel="${btn.dataset.tab}"]`).classList.add('active');
  });
});

// Readiness gauge animation
const gaugeIo = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const circle = document.querySelector('.gauge-fill');
      if (circle) {
        const pct = 0.88;
        const circumference = 326;
        circle.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(.2,.8,.2,1)';
        circle.style.strokeDashoffset = circumference - (circumference * pct);
      }
      gaugeIo.disconnect();
    }
  });
}, { threshold: .4 });
const gaugeTarget = document.querySelector('.ring-gauge');
if (gaugeTarget) gaugeIo.observe(gaugeTarget);

// Header shadow on scroll
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 20 ? '0 6px 20px -10px rgba(0,0,0,.15)' : 'none';
});
