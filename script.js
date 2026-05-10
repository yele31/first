/* ============================================================
   EDUPRIME — Shared Script (script.js)
   ============================================================ */

/* ---- Navbar: scroll solid + hamburger ---- */
const navbar   = document.querySelector('.navbar');
const hamburger= document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('solid', window.scrollY > 30);
});

hamburger?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  const [a,b,c] = hamburger.querySelectorAll('span');
  if (open) {
    a.style.transform = 'rotate(45deg) translate(5px,5px)';
    b.style.opacity   = '0';
    c.style.transform = 'rotate(-45deg) translate(5px,-5px)';
  } else {
    a.style.transform = b.style.opacity = c.style.transform = '';
  }
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger?.querySelectorAll('span').forEach(s => (s.style.transform = s.style.opacity = ''));
  });
});

/* ---- Active nav link ---- */
const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  a.classList.toggle('active', a.getAttribute('href') === page);
});

/* ---- Scroll reveal ---- */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); revealObs.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ---- Counter animation ---- */
const cntObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.target, suf = el.dataset.suffix || '';
    let v = 0, step = end / (1500 / 16);
    const tick = () => { v = Math.min(v + step, end); el.textContent = Math.floor(v) + suf; if (v < end) requestAnimationFrame(tick); };
    tick(); cntObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-target]').forEach(el => cntObs.observe(el));

/* ---- Image slider ---- */
function initSlider() {
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.sdot');
  if (!slides.length) return;
  let cur = 0, timer;
  const go = i => {
    slides[cur].classList.remove('active'); dots[cur]?.classList.remove('active');
    cur = i; slides[cur].classList.add('active'); dots[cur]?.classList.add('active');
  };
  const next = () => go((cur + 1) % slides.length);
  const restart = () => { clearInterval(timer); timer = setInterval(next, 3400); };
  dots.forEach((d, i) => d.addEventListener('click', () => { go(i); restart(); }));
  go(0); restart();
}
initSlider();

/* ---- Course filter tabs ---- */
function initFilter() {
  const tabs  = document.querySelectorAll('.ftab');
  const cards = document.querySelectorAll('.ccard');
  if (!tabs.length) return;
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const f = tab.dataset.filter;
      cards.forEach(c => {
        const show = f === 'all' || c.dataset.cat === f;
        c.style.display = show ? '' : 'none';
        if (show) {
          c.style.opacity = '0'; c.style.transform = 'translateY(14px)';
          requestAnimationFrame(() => {
            c.style.transition = 'opacity .35s ease,transform .35s ease';
            c.style.opacity = '1'; c.style.transform = 'translateY(0)';
          });
        }
      });
    });
  });
}
initFilter();

/* ============================================================
   POPUP — built entirely from JavaScript (no HTML needed)
   Triggered by #popupTrigger button on the home page
   ============================================================ */
function initPopup() {
  const trigger = document.getElementById('popupTrigger');
  if (!trigger) return; // only runs on home page

  /* --- Steps data --- */
  const steps = [
    { num: '1', title: 'Browse the catalog',         desc: 'Pick from web dev, networking, security, or programming courses.' },
    { num: '2', title: 'Enroll for free or premium', desc: 'Many courses are free. Premium tracks unlock projects and certificates.' },
    { num: '3', title: 'Learn at your own pace',     desc: 'No deadlines. Watch, code, and build on your own schedule.' },
    { num: '4', title: 'Ship projects & get certified', desc: 'Complete real projects, earn a certificate, and build your portfolio.' },
  ];

  /* --- Build step list HTML --- */
  const stepsHTML = steps.map(s => `
    <li style="display:flex;align-items:flex-start;gap:.9rem;">
      <span style="min-width:28px;height:28px;border-radius:50%;
        background:rgba(79,138,255,0.15);border:1px solid rgba(79,138,255,0.4);
        display:flex;align-items:center;justify-content:center;
        font-size:.78rem;font-weight:700;color:#4f8aff;flex-shrink:0;">${s.num}</span>
      <div>
        <strong style="color:#fff;font-size:.9rem;">${s.title}</strong>
        <p style="font-size:.83rem;color:#6b7a9a;margin-top:.15rem;line-height:1.6;">${s.desc}</p>
      </div>
    </li>`).join('');

  /* --- Inject modal markup into <body> --- */
  const modal = document.createElement('div');
  modal.id = 'popup';
  modal.innerHTML = `
    <div id="popupBox">
      <button id="popupClose" title="Close">✕</button>
      <div class="popup-icon">🎓</div>
      <h3 class="popup-title">How EduPrime Works</h3>
      <div class="popup-line"></div>
      <ol class="popup-steps">${stepsHTML}</ol>
      <a href="courses.html" class="popup-cta">Get Started Free →</a>
    </div>`;
  document.body.appendChild(modal);

  /* --- Inject scoped styles --- */
  const style = document.createElement('style');
  style.textContent = `
    #popup {
      display:none;position:fixed;inset:0;z-index:9999;
      background:rgba(0,0,0,0.78);backdrop-filter:blur(7px);
      align-items:center;justify-content:center;
    }
    #popup.open { display:flex; }
    #popupBox {
      background:#0c1428;
      border:1px solid rgba(79,138,255,0.35);
      border-radius:16px;padding:2.4rem;
      width:90%;max-width:480px;position:relative;
      box-shadow:0 28px 70px rgba(0,0,0,0.75);
      transform:translateY(32px);opacity:0;
      transition:transform .32s ease,opacity .32s ease;
    }
    #popup.open #popupBox { transform:translateY(0);opacity:1; }
    #popupClose {
      position:absolute;top:1rem;right:1.1rem;
      background:none;border:none;color:rgba(255,255,255,0.35);
      font-size:1.4rem;cursor:pointer;line-height:1;
      transition:color .2s;
    }
    #popupClose:hover { color:#fff; }
    .popup-icon {
      width:56px;height:56px;border-radius:14px;
      background:rgba(79,138,255,0.12);border:1px solid rgba(79,138,255,0.35);
      display:flex;align-items:center;justify-content:center;
      font-size:1.65rem;margin-bottom:1.2rem;
    }
    .popup-title { font-size:1.4rem;font-weight:800;color:#fff;margin-bottom:.4rem; }
    .popup-line  { width:40px;height:3px;background:linear-gradient(90deg,#3b6fff,#6c3fff);border-radius:2px;margin-bottom:1.5rem; }
    .popup-steps { list-style:none;padding:0;display:flex;flex-direction:column;gap:1rem; }
    .popup-cta {
      display:flex;align-items:center;justify-content:center;
      margin-top:1.8rem;padding:.85rem;
      background:linear-gradient(135deg,#3b6fff,#6c3fff);
      color:#fff;font-weight:700;font-size:.95rem;font-family:inherit;
      border-radius:10px;text-decoration:none;
      box-shadow:0 4px 20px rgba(108,63,255,0.4);
      transition:transform .2s,box-shadow .2s;
    }
    .popup-cta:hover { transform:translateY(-2px);box-shadow:0 8px 28px rgba(108,63,255,0.55); }
  `;
  document.head.appendChild(style);

  /* --- Open / close helpers --- */
  function openPopup() {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closePopup() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* --- Event listeners --- */
  trigger.addEventListener('click', openPopup);
  document.getElementById('popupClose').addEventListener('click', closePopup);
  modal.addEventListener('click', e => { if (e.target === modal) closePopup(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePopup(); });
}
initPopup();

/* ============================================================
   CONTACT FORM VALIDATION
   - Validates: name (required), email (required + format),
     phone (optional but validates format if filled),
     message (required)
   - Real-time feedback on blur + live fix on input
   - Shows success toast on valid submit
   ============================================================ */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const toast   = document.getElementById('formToast');
  const submitBtn = document.getElementById('submitBtn');
  if (!form) return;

  /* ---- Validation rules ---- */
  const rules = {
    name: {
      validate(v) {
        if (!v.trim())            return 'Full name is required.';
        if (v.trim().length < 2)  return 'Name must be at least 2 characters.';
        return null;
      }
    },
    email: {
      validate(v) {
        if (!v.trim())                      return 'Email address is required.';
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!re.test(v.trim()))             return 'Enter a valid email (e.g. you@example.com).';
        return null;
      }
    },
    phone: {
      validate(v) {
        if (!v.trim()) return null;  /* optional — skip if empty */
        const re = /^[\d\s+\-().]{7,15}$/;
        if (!re.test(v.trim())) return 'Phone must be 7-15 digits (spaces, +, - allowed).';
        return null;
      }
    },
    message: {
      validate(v) {
        if (!v.trim())             return 'Message is required.';
        if (v.trim().length < 10)  return 'Please write at least 10 characters.';
        return null;
      }
    }
  };

  /* ---- Helper: show / clear error ---- */
  function setError(name, msg) {
    const inp = form.querySelector(`[name="${name}"]`);
    const err = form.querySelector(`[data-err="${name}"]`);
    const ico = form.querySelector(`[data-ico="${name}"]`);
    if (!inp) return;
    inp.classList.add('err'); inp.classList.remove('valid');
    if (err) { err.textContent = msg; err.classList.add('show'); }
    if (ico) ico.textContent = '✕';
  }

  function clearError(name) {
    const inp = form.querySelector(`[name="${name}"]`);
    const err = form.querySelector(`[data-err="${name}"]`);
    const ico = form.querySelector(`[data-ico="${name}"]`);
    if (!inp) return;
    inp.classList.remove('err'); inp.classList.add('valid');
    if (err) err.classList.remove('show');
    if (ico) ico.textContent = '✓';
  }

  function resetField(name) {
    const inp = form.querySelector(`[name="${name}"]`);
    const err = form.querySelector(`[data-err="${name}"]`);
    const ico = form.querySelector(`[data-ico="${name}"]`);
    if (!inp) return;
    inp.classList.remove('err','valid');
    if (err) err.classList.remove('show');
    if (ico) ico.textContent = '';
  }

  /* ---- Attach live listeners ---- */
  Object.keys(rules).forEach(name => {
    const inp = form.querySelector(`[name="${name}"]`);
    if (!inp) return;

    inp.addEventListener('blur', () => {
      const msg = rules[name].validate(inp.value);
      msg ? setError(name, msg) : clearError(name);
    });

    inp.addEventListener('input', () => {
      if (!inp.classList.contains('err')) return;
      const msg = rules[name].validate(inp.value);
      msg ? setError(name, msg) : clearError(name);
    });
  });

  /* ---- Submit ---- */
  form.addEventListener('submit', e => {
    e.preventDefault();
    let hasErr = false;

    Object.keys(rules).forEach(name => {
      const inp = form.querySelector(`[name="${name}"]`);
      if (!inp) return;
      const msg = rules[name].validate(inp.value);
      if (msg) { setError(name, msg); hasErr = true; }
      else      { clearError(name); }
    });

    if (hasErr) return;

    /* Success */
    submitBtn.disabled = true;
    submitBtn.innerHTML = '⟳ Sending…';

    setTimeout(() => {
      form.reset();
      Object.keys(rules).forEach(n => resetField(n));
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Send Message →';
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 5000);
    }, 900);
  });
}
initContactForm();
