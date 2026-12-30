const DEFAULT_DATA = {
  name: "Mayank Vishwakarma",
  role: "Java Backend Developer",
  pillOverride: "",
  heroLine2: "I build clean backend systems.",
  heroSub: "Computer Science undergrad based in India, focusing on Java, Spring Boot, REST APIs, and Data Structures & Algorithms.",
  ctaPrimary: "View Projects",
  ctaGhost: "Let's Talk",
  github: "https://github.com/mayankvishwakarma86437-wq",
  linkedin: "https://linkedin.com/in/mayank-vishwakarma-013588391",
  instagram: "https://www.instagram.com/_mayank_vishwa_?fqnt=MXZ6ZmR0eW1wYnY3Yg==",
  aboutText: "I'm a second-year B.Tech Computer Science student passionate about backend engineering and problem-solving. I focus on building a solid foundation in Core Java, OOP, DSA, and the Spring ecosystem.\n\nAlongside writing code, I actively work on communication and presentation skills so I can explain technical ideas clearly and collaborate effectively.",
  skills: ["Java", "DSA", "OOP", "Python", "C", "communication",],
  certificates: [
    {
      title: "Python Programming Certification",
      issuer: "NPTEL / IIT Madras",
      date: "2026",
      fileData: "",
      fileType: "",
      verifyUrl: ""
    }
  ],

   projects: [
    {
      name: "Tic-Tac-Toe Web App (Spring Boot)",
      status: "live",
      desc: "Full-stack web game built with Spring Boot REST APIs, multi-session isolation via ConcurrentHashMap, and three AI difficulty modes powered by the Minimax algorithm.",
      tech: "Java 21, Spring Boot, Maven, Docker, JS",
      linkText: "Play Live",
      linkUrl: "https://mayank-tictactoe-app.onrender.com/"
    },
    {
      name: "Developer Portfolio (Full-Stack)",
      status: "live",
      desc: "Full-stack portfolio powered by Spring Boot and PostgreSQL with a server-authenticated Admin Panel for live global content updates.",
      tech: "Java 21, Spring Boot, PostgreSQL, JS",
      linkText: "Source Code",
      linkUrl: "https://github.com/mayankvishwakarma86437-wq/mayankvishwakarma86437-wq.github.io"
    }
  ],
  email: "mayankvishwakarma86437@gmail.com",
  location: "India",
  responseTime: "Usually within 24 hours",
  accent: "#6C63FF",
  accent2: "#FFB020"
};

let data = JSON.parse(JSON.stringify(DEFAULT_DATA));
let sessionAdminPassword = "";

async function initPortfolio() {
  renderSite(); // Render defaults immediately while fetching DB
  try {
    const res = await fetch('/api/portfolio');
    if (res.status === 200) {
      const dbData = await res.json();
      data = Object.assign({}, DEFAULT_DATA, dbData);
      renderSite();
    }
  } catch (e) {
    console.warn("Using default portfolio data:", e);
  }
}


const socialIcons = {
  github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.94c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.4-5.27 5.69.42.36.78 1.08.78 2.18v3.24c0 .3.2.66.79.55A10.52 10.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07c-1.28.06-2.15.26-2.91.56a5.9 5.9 0 0 0-2.13 1.39A5.9 5.9 0 0 0 .62 4.15C.32 4.9.12 5.77.06 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.28.26 2.15.56 2.91.31.79.72 1.46 1.39 2.13.67.67 1.34 1.08 2.13 1.39.76.3 1.63.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.28-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.39 5.9 5.9 0 0 0 1.39-2.13c.3-.76.5-1.63.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.28-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.39-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.63-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84Zm0 10.16A4 4 0 1 1 16 12a4 4 0 0 1-4 4Zm6.41-10.4a1.44 1.44 0 1 1-1.44-1.44 1.44 1.44 0 0 1 1.44 1.44Z"/></svg>'
};
const skillIconSvg = '<svg class="skill-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>';
const linkArrowSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M7 7h10v10"/></svg>';

function escapeHtml(s){ return (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function computeGreeting(){
  const h = new Date().getHours();
  return h < 5 ? 'Up late? So am I 🌙' : h < 12 ? 'Good morning — thanks for stopping by ☀️' :
         h < 17 ? 'Good afternoon — welcome!' : h < 21 ? 'Good evening — glad you\'re here' : 'Night owl mode 🌙';
}

function renderSite(){
  document.documentElement.style.setProperty('--accent', data.accent);
  document.documentElement.style.setProperty('--accent2', data.accent2);
  const rgb = hexToRgb(data.accent);
  if(rgb) document.documentElement.style.setProperty('--accent-rgb', rgb.r+','+rgb.g+','+rgb.b);
  document.documentElement.style.setProperty('--accent-2', data.accent2);

  document.getElementById('pillText').textContent = data.pillOverride && data.pillOverride.trim() ? data.pillOverride : computeGreeting();
  document.getElementById('heroTitle').innerHTML = `Hi, I'm <span class="glitch accent-text" data-text="${escapeHtml(data.name)}">${escapeHtml(data.name)}</span><br>${escapeHtml(data.heroLine2)}`;
  document.getElementById('heroSub').textContent = data.heroSub;
  document.getElementById('ctaPrimary').textContent = data.ctaPrimary;
  document.getElementById('ctaGhost').textContent = data.ctaGhost;
  document.getElementById('footerName').textContent = data.name;

  const socialRow = document.getElementById('socialRow');
  socialRow.innerHTML = '';
  [['github',data.github],['linkedin',data.linkedin],['instagram',data.instagram]].forEach(([key,url]) => {
    if(!url) return;
    const a = document.createElement('a');
    a.className = 'social-icon'; a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', key);
    a.innerHTML = socialIcons[key];
    socialRow.appendChild(a);
  });

  const paras = data.aboutText.split(/\n\s*\n/).filter(Boolean);
  document.getElementById('aboutParas').innerHTML = paras.map(p => `<p>${escapeHtml(p)}</p>`).join('');
  const journeyCommits = [
    { hash: 'a1c9f04', msg: 'Full-Stack Portfolio + PostgreSQL', meta: 'Spring Data JPA, server-side auth & Railway deployment', current: true },
    { hash: '728de99', msg: 'Spring Boot Tic-Tac-Toe + Minimax AI', meta: 'Multi-session ConcurrentHashMap, Docker & Render', current: false },
    { hash: '3b4e112', msg: 'Java Core, OOP & DSA Foundation', meta: 'Problem-solving, collections & clean code fundamentals', current: false }
  ];
  const commitsEl = document.getElementById('commitsList');
  if (commitsEl) {
    commitsEl.innerHTML = journeyCommits.map(c => `
      <div class="commit ${c.current ? 'current' : ''}">
        <div class="commit-hash">${c.hash}</div>
        <div class="commit-msg">${escapeHtml(c.msg)}</div>
        <div class="commit-meta">${escapeHtml(c.meta)}</div>
      </div>
    `).join('');
  }

  document.getElementById('skillsGrid').innerHTML = data.skills.map(s => `
    <div class="skill-card reveal tilt">${skillIconSvg}<div class="skill-name">${escapeHtml(s)}</div></div>
  `).join('');
  const certsGrid = document.getElementById('certificatesGrid');
  if (certsGrid) {
    certsGrid.innerHTML = (data.certificates || []).map((c, idx) => {
      let previewHtml = '';
      if (c.fileData && c.fileType === 'pdf') {
        previewHtml = `<div class="cert-pdf-badge">📄 PDF Certificate</div>`;
      } else if (c.fileData) {
        previewHtml = `<img class="cert-preview" src="${c.fileData}" alt="${escapeHtml(c.title)}">`;
      }
      const hasFile = Boolean(c.fileData);
      const hasLink = Boolean(c.verifyUrl);
      const actionText = hasFile ? 'View Certificate' : 'Verify Credential';
      return `
        <div class="project-card reveal tilt">
          ${previewHtml}
          <div class="project-top">
            <h3>${escapeHtml(c.title)}</h3>
            <span class="status-tag live">${escapeHtml(c.date || 'Verified')}</span>
          </div>
          <p>Issued by <strong>${escapeHtml(c.issuer)}</strong></p>
          ${hasFile ? `<a class="project-link view-cert-btn" href="#" data-idx="${idx}">${actionText} ${linkArrowSvg}</a>` :
            (hasLink ? `<a class="project-link" href="${escapeHtml(c.verifyUrl)}" target="_blank" rel="noopener">${actionText} ${linkArrowSvg}</a>` : '')}
        </div>
      `;
    }).join('');

    certsGrid.querySelectorAll('.view-cert-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const cert = (data.certificates || [])[+btn.dataset.idx];
        if (!cert || !cert.fileData) return;
        const parts = cert.fileData.split(',');
        const mime = parts[0].match(/:(.*?);/)[1];
        const bin = atob(parts[1]);
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        const blobUrl = URL.createObjectURL(new Blob([arr], { type: mime }));
        window.open(blobUrl, '_blank', 'noopener');
      });
    });
  }


  document.getElementById('projectsGrid').innerHTML = data.projects.map(p => `
    <div class="project-card ${p.status !== 'live' ? 'placeholder' : ''} reveal tilt">
      <div class="project-top"><h3>${escapeHtml(p.name)}</h3><span class="status-tag ${p.status === 'live' ? 'live' : ''}">${p.status === 'live' ? 'live' : 'in the oven'}</span></div>
      <p>${escapeHtml(p.desc)}</p>
      <div class="tech-row">${(p.tech||'').split(',').map(t=>t.trim()).filter(Boolean).map(t=>`<span class="tech-tag">${escapeHtml(t)}</span>`).join('')}</div>
      <a class="project-link" href="${escapeHtml(p.linkUrl||'#')}" ${/^https?:/.test(p.linkUrl||'') ? 'target="_blank" rel="noopener"' : ''}>${escapeHtml(p.linkText||'View')} ${linkArrowSvg}</a>
    </div>
  `).join('');

  document.getElementById('emailText').innerHTML = `${escapeHtml(data.email)} <button class="copy-btn" id="copyEmailBtn">Copy</button>`;
  document.getElementById('locationText').textContent = data.location;
  document.getElementById('responseText').textContent = data.responseTime;

  bindCopyEmail();
  initRevealObservers();
  initTilt();
}

function hexToRgb(hex){
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex||'');
  return m ? { r: parseInt(m[1],16), g: parseInt(m[2],16), b: parseInt(m[3],16) } : null;
}

function bindCopyEmail(){
  const copyBtn = document.getElementById('copyEmailBtn');
  if(!copyBtn) return;
  copyBtn.addEventListener('click', async () => {
    try{ await navigator.clipboard.writeText(data.email); copyBtn.textContent = 'Copied ✓'; setTimeout(()=>copyBtn.textContent='Copy',1800); }
    catch(e){ copyBtn.textContent = 'Copy manually'; }
  });
}

let revealObserver;
function initRevealObservers(){
  if(revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); revealObserver.unobserve(e.target);} });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

function initTilt(){
  if(!isFinePointer) return;
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left)/r.width - 0.5;
      const py = (e.clientY - r.top)/r.height - 0.5;
      card.style.transform = `perspective(600px) rotateX(${(-py*8).toFixed(2)}deg) rotateY(${(px*8).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ================= YEAR ================= */
document.getElementById('year').textContent = new Date().getFullYear();

/* ================= THEME TOGGLE ================= */
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

const sunPath = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>';
const moonPath = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/>';

function applyTheme(theme) {
  if (theme === 'light') {
    root.setAttribute('data-theme', 'light');
    themeIcon.innerHTML = moonPath; // Light mode mein Moon dikhega (dark karne ke liye)
  } else {
    root.removeAttribute('data-theme');
    themeIcon.innerHTML = sunPath;  // Dark mode mein Sun dikhega (bright karne ke liye)
  }
}

applyTheme(localStorage.getItem('theme') || 'dark');
if (themeToggle){
themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  applyTheme(next);
  localStorage.setItem('theme', next);
});
}


/* ================= MOBILE MENU ================= */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* ================= SCROLL PROGRESS + BACK TO TOP ================= */
const scrollBar = document.getElementById('scrollBar');
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  scrollBar.style.width = pct + '%';
  toTop.classList.toggle('show', h.scrollTop > 500);
});
toTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

/* ================= CLICK RIPPLE ================= */
document.addEventListener('click', e => {
  const r = document.createElement('div');
  r.className = 'click-ripple';
  r.style.left = e.clientX+'px'; r.style.top = e.clientY+'px';
  document.body.appendChild(r);
  r.animate([{ width:'10px', height:'10px', opacity:1 },{ width:'70px', height:'70px', opacity:0 }], { duration:550, easing:'ease-out' });
  setTimeout(() => r.remove(), 560);
});

/* ================= CUSTOM CURSOR ================= */
const isFinePointer = window.matchMedia('(pointer:fine)').matches;
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
if(isFinePointer){
  document.body.classList.add('has-cursor');
  let mx=0,my=0, rx=0, ry=0;
  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursorDot.style.left = mx+'px'; cursorDot.style.top = my+'px';
  });
  (function loop(){ rx += (mx-rx)*0.18; ry += (my-ry)*0.18; cursorRing.style.left = rx+'px'; cursorRing.style.top = ry+'px'; requestAnimationFrame(loop); })();
  document.body.addEventListener('mouseover', e => {
    if(e.target.closest('a,button,input,textarea,.skill-card,.project-card')) cursorRing.classList.add('active');
  });
  document.body.addEventListener('mouseout', e => {
    if(e.target.closest('a,button,input,textarea,.skill-card,.project-card')) cursorRing.classList.remove('active');
  });
  let lastSpark = 0;
  window.addEventListener('mousemove', e => {
    const now = Date.now();
    if(now - lastSpark < 45) return;
    lastSpark = now;
    const s = document.createElement('div');
    s.className = 'sparkle';
    const size = 3 + Math.random()*3;
    s.style.width = size+'px'; s.style.height = size+'px';
    s.style.left = e.clientX+'px'; s.style.top = e.clientY+'px';
    s.style.background = Math.random() > 0.5 ? 'var(--accent)' : 'var(--accent-2)';
    document.body.appendChild(s);
    s.animate([{ transform:'translate(-50%,-50%) scale(1)', opacity:.8 },{ transform:`translate(-50%,-50%) translateY(${10+Math.random()*20}px) scale(0)`, opacity:0 }], { duration:600, easing:'ease-out' });
    setTimeout(() => s.remove(), 620);
  });
} else { cursorDot.style.display='none'; cursorRing.style.display='none'; }

/* ================= CONFETTI ================= */
function burstConfetti(originEl){
  const colors = [data.accent, data.accent2, '#3DDC97', '#FF6B6B', '#4EA1FF'];
  const rect = originEl ? originEl.getBoundingClientRect() : {left: window.innerWidth/2, top: window.innerHeight/2, width:0, height:0};
  const originX = rect.left + rect.width/2, originY = rect.top + rect.height/2;
  for(let i=0;i<60;i++){
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.background = colors[Math.floor(Math.random()*colors.length)];
    piece.style.left = originX+'px'; piece.style.top = originY+'px';
    document.body.appendChild(piece);
    const angle = Math.random()*Math.PI*2, dist = 120 + Math.random()*220;
    const dx = Math.cos(angle)*dist, dy = Math.sin(angle)*dist - 100;
    const rot = Math.random()*720 - 360, dur = 900 + Math.random()*700;
    piece.animate([{ transform:'translate(0,0) rotate(0deg)', opacity:1 },{ transform:`translate(${dx}px, ${dy+300}px) rotate(${rot}deg)`, opacity:0 }], { duration:dur, easing:'cubic-bezier(.2,.7,.4,1)' });
    setTimeout(() => piece.remove(), dur+50);
  }
}

/* ================= MATRIX RAIN ================= */
const matrixCanvas = document.getElementById('matrixCanvas');
const mctx = matrixCanvas.getContext('2d');
let matrixInterval = null;
function resizeMatrix(){ matrixCanvas.width = window.innerWidth; matrixCanvas.height = window.innerHeight; }
window.addEventListener('resize', resizeMatrix); resizeMatrix();
function toggleMatrix(force){
  const turnOn = force !== undefined ? force : !matrixCanvas.classList.contains('on');
  matrixCanvas.classList.toggle('on', turnOn);
  if(turnOn && !matrixInterval){
    const cols = Math.floor(matrixCanvas.width/16); const drops = new Array(cols).fill(1);
    const chars = 'アイウエオカキクケコ01アカサタナハマヤラワ';
    matrixInterval = setInterval(() => {
      mctx.fillStyle = 'rgba(11,15,20,0.08)'; mctx.fillRect(0,0,matrixCanvas.width, matrixCanvas.height);
      mctx.fillStyle = '#3DDC97'; mctx.font = '15px monospace';
      drops.forEach((y,i) => {
        const text = chars[Math.floor(Math.random()*chars.length)];
        mctx.fillText(text, i*16, y*16);
        if(y*16 > matrixCanvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });
    }, 45);
  } else if(!turnOn && matrixInterval){ clearInterval(matrixInterval); matrixInterval = null; mctx.clearRect(0,0,matrixCanvas.width, matrixCanvas.height); }
}

/* ================= SECRET PILL ================= */
let pillTimeout;
function showSecretPill(msg){
  const pill = document.getElementById('secretPill');
  pill.textContent = msg; pill.classList.add('show');
  clearTimeout(pillTimeout); pillTimeout = setTimeout(() => pill.classList.remove('show'), 3200);
}

/* ================= KONAMI CODE ================= */
const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiPos = 0;
window.addEventListener('keydown', e => {
	if (!e.key) return;
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if(key === konami[konamiPos]){
    konamiPos++;
    if(konamiPos === konami.length){
      konamiPos = 0;
      showSecretPill('🎮 Konami Code activated! You found the easter egg.');
      burstConfetti(); toggleMatrix(true); setTimeout(() => toggleMatrix(false), 4000);
    }
  } else { konamiPos = (key === konami[0]) ? 1 : 0; }
});

/* ================= ACHIEVEMENTS ================= */
const unlockedAchievements = new Set();
const achievementWrap = document.getElementById('achievementWrap');
function unlockAchievement(id, icon, title, sub){
  if(unlockedAchievements.has(id)) return;
  unlockedAchievements.add(id);
  const el = document.createElement('div');
  el.className = 'achievement';
  el.innerHTML = `<span class="ach-icon">${icon}</span><div><div class="ach-title">${title}</div><div class="ach-sub">${sub}</div></div>`;
  achievementWrap.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 450); }, 3500);
}
const achMap = { about:['explorer','🧭','Explorer','Found the About section'], skills:['leveled-up','⚡','Leveled Up','Checked out the skills'],
  projects:['scout','🔭','Scout','Browsed the projects'], contact:['closer','🤝','Almost There','Reached the contact form'] };
Object.keys(achMap).forEach(id => {
  const target = document.getElementById(id);
  if(!target) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => { if(en.isIntersecting){ const [key,icon,title,sub] = achMap[id]; unlockAchievement(key,icon,title,sub); obs.unobserve(target); } });
  }, { threshold:0.3 });
  obs.observe(target);
});

/* ================= FORMSPREE CONTACT FORM ================= */
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');
form.addEventListener('submit', async function(e){
  e.preventDefault();
  submitBtn.disabled = true; submitBtn.textContent = 'Sending...'; statusEl.textContent = ''; statusEl.className = 'form-status';
  try {
    const res = await fetch('https://formspree.io/f/mdenwevo', { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form) });
    if(res.ok){ statusEl.textContent = "Message sent! I'll get back to you within 24 hours. 🎉"; statusEl.classList.add('success'); burstConfetti(submitBtn); form.reset(); }
    else { statusEl.textContent = 'Something went wrong. Please try again or email me directly.'; statusEl.classList.add('error'); }
  } catch(err){ statusEl.textContent = 'Something went wrong. Please try again or email me directly.'; statusEl.classList.add('error'); }
  finally { submitBtn.disabled = false; submitBtn.textContent = 'Send Message'; }
});

/* ============================================================
   ADMIN PANEL (CONNECTED TO SPRING BOOT BACKEND)
   ============================================================ */
const adminGear = document.getElementById('adminGear');
const adminLoginOverlay = document.getElementById('adminLoginOverlay');
const adminPanelModal = document.getElementById('adminPanelModal');
const adminPasswordInput = document.getElementById('adminPasswordInput');
const adminLoginError = document.getElementById('adminLoginError');
const togglePwdEye = document.getElementById('togglePwdEye');
const eyeIcon = document.getElementById('eyeIcon');
const eyeOpenSvg = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
const eyeClosedSvg = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';

if (togglePwdEye) {
  togglePwdEye.addEventListener('click', () => {
    const isHidden = adminPasswordInput.type === 'password';
    adminPasswordInput.type = isHidden ? 'text' : 'password';
    eyeIcon.innerHTML = isHidden ? eyeClosedSvg : eyeOpenSvg;
  });
}

adminGear.addEventListener('click', () => {
  if (sessionAdminPassword) {
    populateAdminForm();
    adminPanelModal.classList.add('open');
    return;
  }
  adminPasswordInput.value = '';
  adminPasswordInput.type = 'password';
  if (eyeIcon) eyeIcon.innerHTML = eyeOpenSvg;
  adminLoginError.textContent = '';
  adminLoginOverlay.classList.add('open');
  setTimeout(() => adminPasswordInput.focus(), 50);
});

document.getElementById('adminLoginCancel').addEventListener('click', () => adminLoginOverlay.classList.remove('open'));
document.getElementById('adminLoginSubmit').addEventListener('click', tryAdminLogin);
adminPasswordInput.addEventListener('keydown', e => { if (e.key === 'Enter') tryAdminLogin(); });

async function tryAdminLogin() {
  const pwd = adminPasswordInput.value;
  try {
    const res = await fetch('/api/portfolio/verify', {
      method: 'POST',
      headers: { 'X-Admin-Password': pwd }
    });
    if (res.ok) {
      sessionAdminPassword = pwd;
      adminLoginOverlay.classList.remove('open');
      populateAdminForm();
      adminPanelModal.classList.add('open');
    } else {
      adminLoginError.textContent = 'Incorrect password.';
    }
  } catch (e) {
    adminLoginError.textContent = 'Server error verifying password.';
  }
}

document.getElementById('adminPanelClose').addEventListener('click', () => adminPanelModal.classList.remove('open'));
document.getElementById('adminLogoutBtn').addEventListener('click', () => {
  sessionAdminPassword = '';
  adminPanelModal.classList.remove('open');
});

document.querySelectorAll('.admin-tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.querySelector(`.admin-tab-content[data-tab="${btn.dataset.tab}"]`).classList.add('active');
  });
});

function populateAdminForm() {
  document.getElementById('f_name').value = data.name;
  document.getElementById('f_role').value = data.role;
  document.getElementById('f_pill').value = data.pillOverride || '';
  document.getElementById('f_heroLine2').value = data.heroLine2;
  document.getElementById('f_heroSub').value = data.heroSub;
  document.getElementById('f_ctaPrimary').value = data.ctaPrimary;
  document.getElementById('f_ctaGhost').value = data.ctaGhost;
  document.getElementById('f_github').value = data.github;
  document.getElementById('f_linkedin').value = data.linkedin;
  document.getElementById('f_instagram').value = data.instagram;
  document.getElementById('f_about').value = data.aboutText;
  document.getElementById('f_email').value = data.email;
  document.getElementById('f_location').value = data.location;
  document.getElementById('f_response').value = data.responseTime;
  document.getElementById('f_accent').value = data.accent;
  document.getElementById('f_accentLabel').textContent = data.accent;
  document.getElementById('f_accent2').value = data.accent2;
  document.getElementById('f_accent2Label').textContent = data.accent2;
  document.getElementById('f_accent').oninput = () => document.getElementById('f_accentLabel').textContent = document.getElementById('f_accent').value;
  document.getElementById('f_accent2').oninput = () => document.getElementById('f_accent2Label').textContent = document.getElementById('f_accent2').value;
  renderSkillsAdmin();
  renderCertsAdmin();
  renderProjectsAdmin();
  
}

function renderSkillsAdmin() {
  const wrap = document.getElementById('skillsAdminList');
  wrap.innerHTML = data.skills.map((s, i) => `
    <div class="admin-item-block">
      <button class="remove-btn" data-idx="${i}">Remove</button>
      <div class="field"><label>Skill Name</label><input class="skill-input" data-idx="${i}" value="${escapeHtml(s)}"></div>
    </div>
  `).join('');
  wrap.querySelectorAll('.remove-btn').forEach(b => b.addEventListener('click', () => { data.skills.splice(+b.dataset.idx, 1); renderSkillsAdmin(); }));
}
document.getElementById('addSkillBtn').addEventListener('click', () => { data.skills.push('New Skill'); renderSkillsAdmin(); });
function renderCertsAdmin() {
  const wrap = document.getElementById('certsAdminList');
  if (!wrap) return;
  data.certificates = data.certificates || [];
  wrap.innerHTML = data.certificates.map((c, i) => `
    <div class="admin-item-block">
      <button type="button" class="remove-btn" data-idx="${i}">Remove</button>
      <div class="field"><label>Certificate Title</label><input class="cert-title" data-idx="${i}" value="${escapeHtml(c.title)}"></div>
      <div class="admin-2col">
        <div class="field"><label>Issuer (e.g. NPTEL, HackerRank)</label><input class="cert-issuer" data-idx="${i}" value="${escapeHtml(c.issuer)}"></div>
        <div class="field"><label>Year / Date</label><input class="cert-date" data-idx="${i}" value="${escapeHtml(c.date)}"></div>
      </div>
      <div class="field"><label>Upload Image or PDF ${c.fileData ? '(File attached ✓)' : ''}</label>
        <input type="file" class="cert-file" data-idx="${i}" accept="image/*,application/pdf">
      </div>
      <div class="field"><label>Or External Verification Link (Optional)</label><input class="cert-url" data-idx="${i}" value="${escapeHtml(c.verifyUrl || '')}"></div>
    </div>
  `).join('');

  wrap.querySelectorAll('.remove-btn').forEach(b => b.addEventListener('click', () => {
    collectAdminForm();
    data.certificates.splice(+b.dataset.idx, 1);
    renderCertsAdmin();
  }));

  wrap.querySelectorAll('.cert-file').forEach(inp => inp.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const idx = +inp.dataset.idx;

    if (file.type === 'application/pdf') {
      if (file.size > 4 * 1024 * 1024) {
        alert('Please upload a PDF smaller than 4 MB.');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        data.certificates[idx].fileData = reader.result;
        data.certificates[idx].fileType = 'pdf';
        showAdminToast('PDF attached ✓ — click Save Changes!');
      };
      reader.readAsDataURL(file);
    } else {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const maxW = 1200;
          const scale = img.width > maxW ? maxW / img.width : 1;
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          data.certificates[idx].fileData = canvas.toDataURL('image/jpeg', 0.82);
          data.certificates[idx].fileType = 'image';
          showAdminToast('Image compressed & attached ✓ — click Save Changes!');
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    }
  }));
}

const addCertBtn = document.getElementById('addCertBtn');
if (addCertBtn) {
  addCertBtn.addEventListener('click', () => {
    collectAdminForm();
    data.certificates = data.certificates || [];
    data.certificates.push({ title: 'New Certificate', issuer: 'Organization', date: '2026', fileData: '', fileType: '', verifyUrl: '' });
    renderCertsAdmin();
  });
}

function renderProjectsAdmin() {
  const wrap = document.getElementById('projectsAdminList');
  wrap.innerHTML = data.projects.map((p, i) => `
    <div class="admin-item-block">
      <button class="remove-btn" data-idx="${i}">Remove</button>
      <div class="field"><label>Project Name</label><input class="proj-name" data-idx="${i}" value="${escapeHtml(p.name)}"></div>
      <div class="field"><label>Status</label>
        <select class="proj-status" data-idx="${i}">
          <option value="live" ${p.status === 'live' ? 'selected' : ''}>Live</option>
          <option value="progress" ${p.status !== 'live' ? 'selected' : ''}>In Progress</option>
        </select>
      </div>
      <div class="field"><label>Description</label><textarea class="proj-desc" data-idx="${i}">${escapeHtml(p.desc)}</textarea></div>
      <div class="field"><label>Tech (comma separated)</label><input class="proj-tech" data-idx="${i}" value="${escapeHtml(p.tech)}"></div>
      <div class="admin-2col">
        <div class="field"><label>Link Text</label><input class="proj-linktext" data-idx="${i}" value="${escapeHtml(p.linkText)}"></div>
        <div class="field"><label>Link URL</label><input class="proj-linkurl" data-idx="${i}" value="${escapeHtml(p.linkUrl)}"></div>
      </div>
    </div>
  `).join('');
  wrap.querySelectorAll('.remove-btn').forEach(b => b.addEventListener('click', () => { data.projects.splice(+b.dataset.idx, 1); renderProjectsAdmin(); }));
}
document.getElementById('addProjectBtn').addEventListener('click', () => {
  data.projects.push({ name: 'New Project', status: 'progress', desc: 'Description here.', tech: 'TBD', linkText: 'Learn more', linkUrl: '#contact' });
  renderProjectsAdmin();
});




function collectAdminForm() {
  data.name = document.getElementById('f_name').value.trim() || data.name;
  data.role = document.getElementById('f_role').value.trim();
  data.pillOverride = document.getElementById('f_pill').value;
  data.heroLine2 = document.getElementById('f_heroLine2').value;
  data.heroSub = document.getElementById('f_heroSub').value;
  data.ctaPrimary = document.getElementById('f_ctaPrimary').value;
  data.ctaGhost = document.getElementById('f_ctaGhost').value;
  data.github = document.getElementById('f_github').value;
  data.linkedin = document.getElementById('f_linkedin').value;
  data.instagram = document.getElementById('f_instagram').value;
  data.aboutText = document.getElementById('f_about').value;
  data.email = document.getElementById('f_email').value;
  data.location = document.getElementById('f_location').value;
  data.responseTime = document.getElementById('f_response').value;
  data.accent = document.getElementById('f_accent').value;
  data.accent2 = document.getElementById('f_accent2').value;
  
  document.querySelectorAll('.cert-title').forEach(inp => { data.certificates[+inp.dataset.idx].title = inp.value; });
  document.querySelectorAll('.cert-issuer').forEach(inp => { data.certificates[+inp.dataset.idx].issuer = inp.value; });
  document.querySelectorAll('.cert-date').forEach(inp => { data.certificates[+inp.dataset.idx].date = inp.value; });
  document.querySelectorAll('.cert-url').forEach(inp => { data.certificates[+inp.dataset.idx].verifyUrl = inp.value; });

  document.querySelectorAll('.skill-input').forEach(inp => { data.skills[+inp.dataset.idx] = inp.value; });
  document.querySelectorAll('.proj-name').forEach(inp => { data.projects[+inp.dataset.idx].name = inp.value; });
  document.querySelectorAll('.proj-status').forEach(inp => { data.projects[+inp.dataset.idx].status = inp.value; });
  document.querySelectorAll('.proj-desc').forEach(inp => { data.projects[+inp.dataset.idx].desc = inp.value; });
  document.querySelectorAll('.proj-tech').forEach(inp => { data.projects[+inp.dataset.idx].tech = inp.value; });
  document.querySelectorAll('.proj-linktext').forEach(inp => { data.projects[+inp.dataset.idx].linkText = inp.value; });
  document.querySelectorAll('.proj-linkurl').forEach(inp => { data.projects[+inp.dataset.idx].linkUrl = inp.value; });
}

function showAdminToast(msg) {
  const t = document.getElementById('adminToast');
  t.textContent = msg;
  setTimeout(() => { if (t.textContent === msg) t.textContent = ''; }, 3000);
}

document.getElementById('adminSaveBtn').addEventListener('click', async () => {
  collectAdminForm();
  try {
    const res = await fetch('/api/portfolio', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'X-Admin-Password': sessionAdminPassword
      },
      body: JSON.stringify(data)
    });
    if (res.ok) {
      renderSite();
      showAdminToast('Saved globally to database ✓');
    } else {
      showAdminToast('Error saving (check password)');
    }
  } catch (e) {
    showAdminToast('Network error saving to server');
  }
});

document.getElementById('exportJsonBtn').addEventListener('click', () => {
  collectAdminForm();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'portfolio-backup.json'; a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('resetDataBtn').addEventListener('click', async () => {
  if (!confirm('Reset database content back to defaults?')) return;
  data = JSON.parse(JSON.stringify(DEFAULT_DATA));
  populateAdminForm();
  document.getElementById('adminSaveBtn').click();
});

/* ================= INITIAL RENDER ================= */
initPortfolio();
