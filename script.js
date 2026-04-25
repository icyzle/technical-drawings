/* ---------- Starfield background ---------- */
(function () {
  const canvas = document.getElementById('sky');
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  let w, h, stars = [], shoot = null;

  function resize() {
    w = canvas.width = window.innerWidth * dpr;
    h = canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    seed();
  }

  function seed() {
    const count = Math.min(220, Math.floor((window.innerWidth * window.innerHeight) / 6000));
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.3,
        tw: Math.random() * Math.PI * 2,
        sp: Math.random() * 0.02 + 0.005,
        tint: Math.random() > 0.85 ? 'rgba(255,232,163,' : 'rgba(220,235,255,'
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);

    const g = ctx.createRadialGradient(w * 0.7, h * 0.3, 0, w * 0.7, h * 0.3, Math.max(w, h) * 0.7);
    g.addColorStop(0, 'rgba(80,100,180,0.08)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    for (const s of stars) {
      s.tw += s.sp;
      const a = 0.5 + Math.sin(s.tw) * 0.5;
      ctx.beginPath();
      ctx.fillStyle = s.tint + (a * 0.9).toFixed(2) + ')';
      ctx.arc(s.x, s.y, s.r * dpr, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!shoot && Math.random() < 0.005) {
      shoot = {
        x: Math.random() * w * 0.6,
        y: Math.random() * h * 0.4,
        vx: 6 + Math.random() * 4,
        vy: 2 + Math.random() * 2,
        life: 1
      };
    }
    if (shoot) {
      ctx.strokeStyle = 'rgba(255,255,255,' + shoot.life + ')';
      ctx.lineWidth = 1.5 * dpr;
      ctx.beginPath();
      ctx.moveTo(shoot.x, shoot.y);
      ctx.lineTo(shoot.x - shoot.vx * 8, shoot.y - shoot.vy * 8);
      ctx.stroke();
      shoot.x += shoot.vx;
      shoot.y += shoot.vy;
      shoot.life -= 0.012;
      if (shoot.life <= 0 || shoot.x > w || shoot.y > h) shoot = null;
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
})();

/* ---------- Image carousel ---------- */
(function () {
  const track = document.getElementById('car-track');
  const prev  = document.getElementById('car-prev');
  const next  = document.getElementById('car-next');
  const dots  = document.getElementById('car-dots');
  const cur   = document.getElementById('car-current');
  const carousel = document.getElementById('carousel');
  if (!track) return;

  const slides = track.children.length;
  let i = 0;
  let paused = false;

  for (let k = 0; k < slides; k++) {
    const d = document.createElement('button');
    d.className = 'car-dot' + (k === 0 ? ' active' : '');
    d.addEventListener('click', () => go(k));
    dots.appendChild(d);
  }

  function go(n) {
    i = (n + slides) % slides;
    track.style.transform = 'translateX(-' + (i * 100) + '%)';
    [...dots.children].forEach((d, k) => d.classList.toggle('active', k === i));
    cur.textContent = String(i + 1).padStart(2, '0');
  }

  prev.addEventListener('click', () => go(i - 1));
  next.addEventListener('click', () => go(i + 1));
  carousel.addEventListener('mouseenter', () => { paused = true; });
  carousel.addEventListener('mouseleave', () => { paused = false; });

  setInterval(() => { if (!paused) go(i + 1); }, 4000);
})();