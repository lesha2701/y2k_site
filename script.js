// -----------------------------
// Ticker
// -----------------------------
(function ticker(){
  const track = document.getElementById('tickerTrack');
  if (!track) return;

  const base = track.textContent.trim();
  track.textContent = `${base}   ${base}   ${base}`;

  let x = 0;
  const speed = 0.55;

  function tick(){
    x -= speed;
    const limit = track.scrollWidth / 3;
    if (Math.abs(x) > limit) x = 0;
    track.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(tick);
  }
  tick();
})();

// -----------------------------
// Toast notifications
// -----------------------------
function ensureToast(){
  let toast = document.getElementById('toast');
  if (toast) return toast;

  toast = document.createElement('div');
  toast.id = 'toast';
  toast.setAttribute('aria-live','polite');
  toast.style.position = 'fixed';
  toast.style.right = '12px';
  toast.style.bottom = '74px';
  toast.style.zIndex = '9999';
  toast.style.maxWidth = '82vw';
  toast.style.pointerEvents = 'none';
  document.body.appendChild(toast);
  return toast;
}

function showToast(text){
  const root = ensureToast();
  const el = document.createElement('div');
  el.textContent = text;

  el.style.pointerEvents = 'none';
  el.style.marginTop = '8px';
  el.style.padding = '10px 12px';
  el.style.borderRadius = '14px';
  el.style.border = '1px solid rgba(255,255,255,.14)';
  el.style.background = 'rgba(10,12,20,.82)';
  el.style.backdropFilter = 'blur(10px)';
  el.style.color = 'rgba(214,215,255,.95)';
  el.style.fontFamily = '"Share Tech Mono", ui-monospace, monospace';
  el.style.fontSize = '12px';
  el.style.boxShadow = '0 18px 50px rgba(0,0,0,.55)';
  el.style.opacity = '0';
  el.style.transform = 'translateY(8px)';

  root.appendChild(el);

  requestAnimationFrame(() => {
    el.style.transition = 'opacity 240ms ease, transform 240ms ease';
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  });

  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
  }, 1300);

  setTimeout(() => el.remove(), 1700);
}

// -----------------------------
// Boot screen (fast, first visit only)
// -----------------------------
(function boot(){
  const key = 'y2k_boot_done';
  const done = localStorage.getItem(key) === '1';
  if (done) return;

  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.inset = '0';
  overlay.style.zIndex = '9998';
  overlay.style.display = 'grid';
  overlay.style.placeItems = 'center';
  overlay.style.background = 'rgba(5,6,10,.88)';
  overlay.style.backdropFilter = 'blur(8px)';

  const box = document.createElement('div');
  box.style.padding = '16px 18px';
  box.style.borderRadius = '14px';
  box.style.border = '1px solid rgba(255,255,255,.14)';
  box.style.background = 'rgba(10,12,20,.75)';
  box.style.color = 'rgba(214,215,255,.95)';
  box.style.fontFamily = '"VT323", ui-monospace, monospace';
  box.style.fontSize = '34px';
  box.style.letterSpacing = '1px';
  box.style.boxShadow = '0 18px 50px rgba(0,0,0,.55)';
  box.textContent = 'BOOTING...';

  overlay.appendChild(box);
  document.body.appendChild(overlay);

  setTimeout(() => {
    overlay.style.transition = 'opacity 260ms ease';
    overlay.style.opacity = '0';
    setTimeout(() => overlay.remove(), 280);
    localStorage.setItem(key, '1');
  }, 800);
})();

// -----------------------------
// Fake visitor counter
// -----------------------------
(function visitors(){
  const el = document.getElementById('visitors');
  if (!el) return;

  const key = 'y2k_visitors';
  const base = 420;
  let v = parseInt(localStorage.getItem(key) || '', 10);

  if (!Number.isFinite(v)) v = base + Math.floor(Math.random() * 80);
  v += 1;
  localStorage.setItem(key, String(v));

  el.textContent = String(v).padStart(6, '0');
})();

// -----------------------------
// Status radio -> label update
// -----------------------------
(function status(){
  const out = document.getElementById('statusNow');
  const radios = document.querySelectorAll('input[name="status"]');
  if (!out || !radios.length) return;

  function update(){
    const checked = document.querySelector('input[name="status"]:checked');
    out.textContent = checked ? checked.value : 'ONLINE';
  }
  radios.forEach(r => r.addEventListener('change', update));
  update();
})();

// -----------------------------
// Clipboard helpers
// -----------------------------
async function copyText(text){
  try{
    await navigator.clipboard.writeText(text);
    return true;
  }catch{
    return false;
  }
}

document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', async () => {
    const text = btn.getAttribute('data-copy') || '';
    const ok = await copyText(text);
    const prev = btn.textContent;
    btn.textContent = ok ? 'COPIED' : 'COPY FAILED';
    showToast(ok ? 'Copied to clipboard.' : 'Clipboard blocked.');
    setTimeout(() => btn.textContent = prev, 1200);
  });
});

(function brief(){
  const btn = document.getElementById('copyBrief');
  if (!btn) return;

  const template =
`Hi! I want a Y2K/skate edit.

1) Footage link:
2) Platform: TikTok / Reels
3) Length: (e.g. 15–30s)
4) References (2–3 links):
5) Text/captions: yes/no (what to write)
6) Deadline:
7) Budget:`;

  btn.addEventListener('click', async () => {
    const ok = await copyText(template);
    const prev = btn.textContent;
    btn.textContent = ok ? 'COPIED' : 'FAILED';
    showToast(ok ? 'Brief template copied.' : 'Clipboard blocked.');
    setTimeout(() => btn.textContent = prev, 1200);
  });
})();

// -----------------------------
// Mailto contact form
// -----------------------------
(function contactForm(){
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const msg = form.elements.msg.value.trim();

    const to = 'youremail@example.com';
    const subject = encodeURIComponent(`Y2K Edit Inquiry — ${name || 'Client'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}\n`
    );

    showToast('Opening mail client...');
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
})();

// -----------------------------
// Taskbar scroll nav + active state
// -----------------------------
(function taskbarNav(){
  const tasks = Array.from(document.querySelectorAll('.task[data-scroll]'));
  if (!tasks.length) return;

  tasks.forEach(btn => {
    btn.addEventListener('click', () => {
      const sel = btn.getAttribute('data-scroll');
      const el = sel ? document.querySelector(sel) : null;
      if (!el) return;
      el.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  const sections = ['#home','#works','#services','#pack','#game','#contact']
    .map(s => document.querySelector(s))
    .filter(Boolean);

  const bySel = new Map(tasks.map(t => [t.getAttribute('data-scroll'), t]));

  const io = new IntersectionObserver((entries) => {
    const visible = entries
      .filter(e => e.isIntersecting)
      .sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;

    tasks.forEach(t => t.classList.remove('is-active'));
    const id = `#${visible.target.id}`;
    const btn = bySel.get(id);
    if (btn) btn.classList.add('is-active');
  }, { threshold: [0.25, 0.4, 0.6] });

  sections.forEach(s => io.observe(s));
})();

// -----------------------------
// Start Menu (Windows vibe)
// -----------------------------
(function startMenu(){
  const btn = document.getElementById('startBtn');
  const menu = document.getElementById('startMenu');
  if (!btn || !menu) return;

  const open = () => {
    menu.classList.add('is-open');
    btn.classList.add('is-open');
    btn.setAttribute('aria-expanded','true');
    menu.setAttribute('aria-hidden','false');
  };
  const close = () => {
    menu.classList.remove('is-open');
    btn.classList.remove('is-open');
    btn.setAttribute('aria-expanded','false');
    menu.setAttribute('aria-hidden','true');
  };
  const toggle = () => menu.classList.contains('is-open') ? close() : open();

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    toggle();
    showToast(menu.classList.contains('is-open') ? 'Start menu opened.' : 'Start menu closed.');
  });

  // Click outside closes
  document.addEventListener('pointerdown', (e) => {
    const target = e.target;
    const inside = menu.contains(target) || btn.contains(target);
    if (!inside) close();
  });

  // Buttons inside menu
  menu.querySelectorAll('[data-scroll]').forEach(b => {
    b.addEventListener('click', () => {
      const sel = b.getAttribute('data-scroll');
      const el = sel ? document.querySelector(sel) : null;
      if (!el) return;
      close();
      el.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  // Reset boot
  document.getElementById('smWipeBoot')?.addEventListener('click', () => {
    localStorage.removeItem('y2k_boot_done');
    showToast('Boot screen reset. Reload to see it.');
  });
})();

// Start button double-role: long press can still go top if you want (kept simple)
document.getElementById('startBtn')?.addEventListener('dblclick', () => {
  showToast('Start → top');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// -----------------------------
// Clock
// -----------------------------
(function clock(){
  const el = document.getElementById('clock');
  if (!el) return;

  function tick(){
    const d = new Date();
    const hh = String(d.getHours()).padStart(2,'0');
    const mm = String(d.getMinutes()).padStart(2,'0');
    el.textContent = `${hh}:${mm}`;
  }
  tick();
  setInterval(tick, 1000 * 20);
})();

// Footer year
document.getElementById('year').textContent = String(new Date().getFullYear());

// -----------------------------
// Small UI interaction: window bar “glitch pulse”
// -----------------------------
(function windowBarGlitch(){
  const bars = document.querySelectorAll('.win__bar');
  if (!bars.length) return;

  bars.forEach(bar => {
    let timer = null;
    const on = () => {
      bar.classList.add('is-glitch');
      clearTimeout(timer);
      timer = setTimeout(() => bar.classList.remove('is-glitch'), 650);
    };
    bar.addEventListener('mouseenter', on);
    bar.addEventListener('touchstart', on, {passive:true});
  });
})();

// -----------------------------
// MINI GAME: Skater Tap (random spacing + tricks)
// Tap/click = jump
// Double tap in air = kickflip (+bonus)
// Hold in air (~220ms) = 360 spin (+bonus)
// -----------------------------
(function skaterTapGame(){
  const canvas = document.getElementById('gameCanvas');
  const scoreEl = document.getElementById('gameScore');
  const highEl = document.getElementById('gameHigh');
  if (!canvas || !scoreEl || !highEl) return;

  const ctx = canvas.getContext('2d', { alpha: true });

  const highKey = 'y2k_game_high_tap';
  let high = parseInt(localStorage.getItem(highKey) || '0', 10);
  if (!Number.isFinite(high)) high = 0;
  highEl.textContent = String(high).padStart(4, '0');

  const W = canvas.width;
  const H = canvas.height;
  const groundY = H - 90;

  const skater = {
    x: 130,
    y: groundY,
    vy: 0,
    onGround: true,
    boost: 0,
    trick: 'none',   // none | kickflip | spin
    trickRot: 0,
    trickTime: 0
  };

  let obstacles = [];
  let particles = [];
  let speed = 4.2;
  let score = 0;
  let alive = true;
  let t = 0;

  // variable spawn
  let spawnIn = 60;

  function rand(min, max){ return min + Math.random()*(max-min); }
  function clamp(v,min,max){ return Math.max(min, Math.min(max, v)); }

  function reset(){
    obstacles = [];
    particles = [];
    speed = 4.2;
    score = 0;
    alive = true;
    t = 0;

    spawnIn = 60;

    skater.y = groundY;
    skater.vy = 0;
    skater.onGround = true;
    skater.boost = 0;
    skater.trick = 'none';
    skater.trickRot = 0;
    skater.trickTime = 0;

    scoreEl.textContent = '0000';
  }

  function scheduleNextSpawn(){
    // Random distance that scales with speed.
    // Higher speed => slightly smaller average, still random.
    const base = clamp(76 - speed*3.0, 38, 76);
    spawnIn = Math.floor(base + rand(10, 52));
  }

  function spawnObstacle(){
    const r = Math.random();
    let kind = 'cone';
    if (r > 0.70) kind = 'rail';
    if (r > 0.92) kind = 'stack';

    let w = 26, h = 34, y = groundY + 12;

    if (kind === 'rail'){
      w = rand(44, 72);
      h = rand(14, 18);
      y = groundY + 26;
    }
    if (kind === 'stack'){
      w = rand(30, 44);
      h = rand(44, 58);
      y = groundY + 0;
    }

    obstacles.push({ x: W + 40, y, w, h, kind });
    scheduleNextSpawn();
  }

  function emitSpark(x, y){
    for (let i=0;i<8;i++){
      particles.push({
        x, y,
        vx: (Math.random()-0.5)*2.0,
        vy: (Math.random()-1.2)*2.0,
        a: 0.9,
        r: 2 + Math.random()*2
      });
    }
  }

  function jump(power){
    if (!alive) return;
    if (skater.onGround){
      skater.vy = -power;
      skater.onGround = false;
      emitSpark(skater.x + 12, skater.y + 54);
    }
  }

  function startTrick(type){
    if (!alive) return;
    if (skater.onGround) return;
    if (skater.trick !== 'none') return;

    skater.trick = type;
    skater.trickRot = 0;
    skater.trickTime = 0;

    // bonus
    score += (type === 'kickflip') ? 6 : 10;
    scoreEl.textContent = String(score).padStart(4,'0');
    showToast(type === 'kickflip' ? 'KICKFLIP +6' : '360 SPIN +10');
  }

  // Controls: tap + double tap; hold in air
  let lastTap = 0;
  let pressTimer = null;
  let isPressing = false;

  function onPressStart(){
    if (!alive){
      reset();
      return;
    }

    isPressing = true;

    const now = performance.now();
    const dt = now - lastTap;
    lastTap = now;

    // Double tap in air => kickflip
    if (!skater.onGround && dt < 240){
      startTrick('kickflip');
      return;
    }

    // Ground => jump
    if (skater.onGround){
      skater.boost = 14;
      jump(12.8);
      return;
    }

    // Hold in air => spin
    clearTimeout(pressTimer);
    pressTimer = setTimeout(() => {
      if (isPressing && !skater.onGround){
        startTrick('spin');
      }
    }, 220);
  }

  function onPressEnd(){
    isPressing = false;
    clearTimeout(pressTimer);
  }

  canvas.addEventListener('pointerdown', (e) => { e.preventDefault(); onPressStart(); });
  canvas.addEventListener('pointerup', onPressEnd);
  canvas.addEventListener('pointercancel', onPressEnd);
  canvas.addEventListener('pointerleave', onPressEnd);

  window.addEventListener('keydown', (e) => {
    if (e.key === ' ') onPressStart();
    if (e.key === 'r' || e.key === 'R') reset();
  });

  function rectsOverlap(ax,ay,aw,ah, bx,by,bw,bh){
    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
  }

  function roundRect(x,y,w,h,r){
    const rr = Math.min(r, w/2, h/2);
    ctx.beginPath();
    ctx.moveTo(x+rr, y);
    ctx.arcTo(x+w, y, x+w, y+h, rr);
    ctx.arcTo(x+w, y+h, x, y+h, rr);
    ctx.arcTo(x, y+h, x, y, rr);
    ctx.arcTo(x, y, x+w, y, rr);
    ctx.closePath();
  }

  function drawBackground(){
    ctx.save();

    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, 'rgba(52,245,255,0.14)');
    grad.addColorStop(0.5, 'rgba(255,75,216,0.10)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // ground
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(0, groundY + 60, W, H - (groundY + 60));

    // lane line
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.setLineDash([10, 10]);
    ctx.beginPath();
    ctx.moveTo(0, groundY + 60);
    ctx.lineTo(W, groundY + 60);
    ctx.stroke();
    ctx.setLineDash([]);

    // subtle streaks
    ctx.globalAlpha = 0.08;
    ctx.fillStyle = 'white';
    for (let i=0;i<6;i++){
      const y = 40 + i*28;
      const x = ((t*0.8) % (W+160)) - 160;
      ctx.fillRect(x, y, 120, 2);
    }

    ctx.restore();
  }

  function drawParticles(){
    particles.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.a;
      ctx.fillStyle = 'rgba(125,255,90,0.85)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fill();
      ctx.restore();
    });
  }

  function drawObstacles(){
    obstacles.forEach(o => {
      ctx.save();

      if (o.kind === 'cone'){
        ctx.fillStyle = 'rgba(255,75,216,0.85)';
        ctx.strokeStyle = 'rgba(255,255,255,0.30)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(o.x + o.w/2, o.y);
        ctx.lineTo(o.x, o.y + o.h);
        ctx.lineTo(o.x + o.w, o.y + o.h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (o.kind === 'rail'){
        ctx.fillStyle = 'rgba(52,245,255,0.28)';
        ctx.strokeStyle = 'rgba(255,255,255,0.25)';
        ctx.lineWidth = 1;
        roundRect(o.x, o.y, o.w, o.h, 8);
        ctx.fill();
        ctx.stroke();
      } else {
        // stack
        ctx.fillStyle = 'rgba(255,255,255,0.10)';
        ctx.strokeStyle = 'rgba(255,75,216,0.40)';
        ctx.lineWidth = 1;
        roundRect(o.x, o.y, o.w, o.h, 10);
        ctx.fill();
        ctx.stroke();

        ctx.globalAlpha = 0.25;
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.beginPath();
        ctx.moveTo(o.x+6, o.y+o.h-10);
        ctx.lineTo(o.x+o.w-6, o.y+10);
        ctx.stroke();
      }

      ctx.restore();
    });
  }

  function drawSkater(){
    ctx.save();

    const x = skater.x;
    const y = skater.y;

    // Trick rotation pivot
    const cx = x + 26;
    const cy = y + 50;

    ctx.translate(cx, cy);
    ctx.rotate(skater.trickRot);
    ctx.translate(-cx, -cy);

    // board (chrome)
    const g = ctx.createLinearGradient(x, y+46, x+48, y+46);
    g.addColorStop(0, 'rgba(255,255,255,0.95)');
    g.addColorStop(0.4, 'rgba(185,194,255,0.95)');
    g.addColorStop(0.8, 'rgba(158,252,255,0.95)');
    g.addColorStop(1, 'rgba(255,255,255,0.95)');

    ctx.fillStyle = g;
    roundRect(x, y+44, 52, 14, 10);
    ctx.fill();

    // wheels
    ctx.fillStyle = 'rgba(255,75,216,0.85)';
    ctx.beginPath(); ctx.arc(x+12, y+60, 3, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(x+40, y+60, 3, 0, Math.PI*2); ctx.fill();

    // body
    ctx.strokeStyle = 'rgba(255,255,255,0.78)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';

    // head
    ctx.fillStyle = 'rgba(125,255,90,0.75)';
    ctx.beginPath();
    ctx.arc(x+26, y+14, 7, 0, Math.PI*2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x+26, y+22);
    ctx.lineTo(x+26, y+40);
    ctx.stroke();

    // arms
    ctx.beginPath();
    ctx.moveTo(x+26, y+26);
    ctx.lineTo(x+12, y+34);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x+26, y+26);
    ctx.lineTo(x+40, y+34);
    ctx.stroke();

    // legs
    ctx.beginPath();
    ctx.moveTo(x+26, y+40);
    ctx.lineTo(x+16, y+52);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x+26, y+40);
    ctx.lineTo(x+36, y+52);
    ctx.stroke();

    ctx.restore();

    // Trick label
    if (skater.trick !== 'none'){
      ctx.save();
      ctx.globalAlpha = 0.75;
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      roundRect(12, H-44, 160, 28, 12);
      ctx.fill();

      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.font = '20px VT323';
      ctx.fillText(skater.trick === 'kickflip' ? 'KICKFLIP' : '360 SPIN', 22, H-24);
      ctx.restore();
    }
  }

  function drawHUD(){
    ctx.save();
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    roundRect(12, 12, 210, 48, 12);
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = '22px VT323';
    ctx.fillText(`SCORE: ${String(score).padStart(4,'0')}`, 22, 42);

    if (!alive){
      ctx.fillStyle = 'rgba(255,75,216,0.95)';
      ctx.font = '44px VT323';
      ctx.fillText('WIPEOUT', W/2 - 78, H/2 - 10);
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.font = '22px VT323';
      ctx.fillText('TAP TO RESTART', W/2 - 72, H/2 + 24);
    }
    ctx.restore();
  }

  function update(){
    t++;

    if (alive){
      if (t % 220 === 0) speed += 0.22;
      if (skater.boost > 0) skater.boost -= 1;

      const currentSpeed = speed + (skater.boost > 0 ? 1.2 : 0);

      // physics
      skater.vy += 0.62;
      skater.y += skater.vy;

      if (skater.y >= groundY){
        skater.y = groundY;
        skater.vy = 0;
        skater.onGround = true;

        skater.trick = 'none';
        skater.trickRot = 0;
        skater.trickTime = 0;
      }else{
        skater.onGround = false;
      }

      // trick rotation in air
      if (!skater.onGround && skater.trick !== 'none'){
        skater.trickTime++;
        skater.trickRot += (skater.trick === 'kickflip') ? 0.42 : 0.26;
      }

      // spawn randomness
      spawnIn--;
      if (spawnIn <= 0) spawnObstacle();

      // obstacles move
      obstacles.forEach(o => o.x -= currentSpeed);
      obstacles = obstacles.filter(o => o.x > -140);

      // particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05;
        p.a *= 0.96;
      });
      particles = particles.filter(p => p.a > 0.06);

      // collision
      const sx = skater.x + 8;
      const sy = skater.y + 14;
      const sw = 44;
      const sh = 50;

      for (const o of obstacles){
        if (rectsOverlap(sx,sy,sw,sh, o.x,o.y,o.w,o.h)){
          alive = false;
          emitSpark(sx+10, sy+40);
          break;
        }
      }

      // score
      if (t % 10 === 0) score += 1;
      scoreEl.textContent = String(score).padStart(4,'0');

      if (score > high){
        high = score;
        localStorage.setItem(highKey, String(high));
        highEl.textContent = String(high).padStart(4,'0');
      }
    }

    // draw
    ctx.clearRect(0,0,W,H);
    drawBackground();
    drawParticles();
    drawObstacles();
    drawSkater();
    drawHUD();

    requestAnimationFrame(update);
  }

  reset();
  scheduleNextSpawn();
  update();
})();
