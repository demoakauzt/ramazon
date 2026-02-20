/* ============================================
   RAMAZON MUBORAK — qliber.uz
   script.js
   ============================================ */

/* ===== YULDUZLAR ===== */
const canvas = document.getElementById('sky');
const ctx    = canvas.getContext('2d');
let W, H, stars = [];

function initCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;

  stars = Array.from({ length: 200 }, () => ({
    x:     Math.random(),
    y:     Math.random(),
    r:     Math.random() * 1.8 + 0.2,
    phase: Math.random() * Math.PI * 2,
    spd:   0.0015 + Math.random() * 0.007,
    color: Math.random() > 0.85 ? 'rgba(255,240,180,' : 'rgba(255,250,220,'
  }));
}

initCanvas();
window.addEventListener('resize', initCanvas);

function renderStars(t) {
  ctx.clearRect(0, 0, W, H);
  stars.forEach(s => {
    const alpha = 0.15 + 0.85 * Math.abs(Math.sin(t * s.spd + s.phase));
    ctx.beginPath();
    ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
    ctx.fillStyle = s.color + alpha + ')';
    ctx.fill();
  });
  requestAnimationFrame(renderStars);
}
requestAnimationFrame(renderStars);

/* ===== OY YULDUZ MILTILLASHI ===== */
const starEl = document.getElementById('starEl');
let starAngle = 0;

function animateStar() {
  starAngle += 0.028;
  const sc = 1 + 0.1 * Math.sin(starAngle);
  if (starEl) {
    starEl.setAttribute('transform', `translate(183,112) scale(${sc})`);
  }
  requestAnimationFrame(animateStar);
}
animateStar();

/* ===== UCHUVCHI ZARRALAR ===== */
function createParticles() {
  for (let i = 0; i < 24; i++) {
    const p  = document.createElement('div');
    p.className = 'particle';
    const sz = 2 + Math.random() * 5;
    p.style.cssText = `
      width:  ${sz}px;
      height: ${sz}px;
      left:   ${Math.random() * 100}%;
      top:    ${30 + Math.random() * 65}%;
      --dx:   ${(Math.random() - 0.5) * 60}px;
      animation-delay:    ${Math.random() * 12}s;
      animation-duration: ${9 + Math.random() * 14}s;
    `;
    document.body.appendChild(p);
  }
}
createParticles();

/* ===== SCROLL REVEAL (Intersection Observer) ===== */
const revealEls = document.querySelectorAll(
  '.feat-card, .dua-banner, .footer'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));

/* ===== MOON PARALLAX (Gyroscope / Mouse) ===== */
let moonEl = document.querySelector('.moon-hero');

// Mouse parallax (desktop)
document.addEventListener('mousemove', (e) => {
  if (!moonEl) return;
  const cx = window.innerWidth  / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;
  moonEl.style.transform = `translate(${dx * 8}px, ${dy * 6}px)`;
});

// Gyroscope parallax (mobile)
if (window.DeviceOrientationEvent) {
  window.addEventListener('deviceorientation', (e) => {
    if (!moonEl) return;
    const x = Math.min(Math.max(e.gamma || 0, -20), 20) / 20;
    const y = Math.min(Math.max((e.beta  || 0) - 30, -20), 20) / 20;
    moonEl.style.transform = `translate(${x * 7}px, ${y * 5}px)`;
  });
}
