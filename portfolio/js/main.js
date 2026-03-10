// ===== CURSOR =====
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx - 6 + 'px';
  cursor.style.top = my - 6 + 'px';
});

(function anim() {
  rx += (mx - rx) * .12;
  ry += (my - ry) * .12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(anim);
})();

document.querySelectorAll('a,button,.skill-card,.project-card,.hack-card,.cert-card,.exp-card').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.style.transform = 'scale(2)'; ring.style.width = '52px'; ring.style.height = '52px'; });
  el.addEventListener('mouseleave', () => { cursor.style.transform = 'scale(1)'; ring.style.width = '36px'; ring.style.height = '36px'; });
});


// ===== TYPING EFFECT =====
const phrases = [
  'building_rpa_automations()',
  'developing_web_applications()',
  'solving_dsa_problems()',
  'exploring_salesforce_crm()',
  'learning_generative_ai()',
  'automating_with_uipath()'
];
let pi = 0, ci = 0, del = false;
const tel = document.getElementById('typed-text');

function type() {
  const cur = phrases[pi];
  if (!del) {
    tel.textContent = cur.slice(0, ++ci);
    if (ci === cur.length) { del = true; setTimeout(type, 1800); return; }
  } else {
    tel.textContent = cur.slice(0, --ci);
    if (ci === 0) { del = false; pi = (pi + 1) % phrases.length; }
  }
  setTimeout(type, del ? 38 : 72);
}
type();


// ===== SCROLL REVEAL =====
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      e.target.querySelectorAll('.skill-fill').forEach(b => { b.style.width = b.dataset.width + '%'; });
    }
  });
}, { threshold: .1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * .1 + 's';
  obs.observe(el);
});


// ===== NAV SCROLL =====
window.addEventListener('scroll', () => {
  document.querySelector('nav').style.background = window.scrollY > 60
    ? 'rgba(3,7,18,.97)'
    : 'linear-gradient(to bottom,rgba(3,7,18,.95),transparent)';
});


// ===== CONTACT FORM (EmailJS) =====
// To enable real email sending:
// 1. Sign up at https://www.emailjs.com (free plan: 200 emails/month)
// 2. Create a service (Gmail), create an email template
// 3. Replace YOUR_PUBLIC_KEY, YOUR_SERVICE_ID, YOUR_TEMPLATE_ID below
// 4. Uncomment the emailjs lines and remove the mailto fallback

document.getElementById('formBtn').addEventListener('click', function () {
  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const message = document.getElementById('contactMessage').value.trim();
  const statusEl = document.getElementById('formStatus');

  if (!name || !email || !message) {
    statusEl.textContent = '> Error: All fields are required.';
    statusEl.className = 'form-status error';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    statusEl.textContent = '> Error: Invalid email format.';
    statusEl.className = 'form-status error';
    return;
  }

  // --- OPTION A: mailto fallback (works immediately, no setup needed) ---
  const subject = encodeURIComponent('Portfolio Inquiry from ' + name);
  const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message);
  window.location.href = 'mailto:grandhimohithgopikrishna@gmail.com?subject=' + subject + '&body=' + body;

  statusEl.textContent = '> Message queued. Your email client will open shortly.';
  statusEl.className = 'form-status success';

  // --- OPTION B: EmailJS (uncomment after setup) ---
  // emailjs.init("YOUR_PUBLIC_KEY");
  // const btn = this;
  // btn.textContent = 'SENDING...';
  // btn.disabled = true;
  // emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", { from_name: name, from_email: email, message: message })
  //   .then(() => {
  //     statusEl.textContent = '> Message sent successfully! I\'ll respond within 24 hours.';
  //     statusEl.className = 'form-status success';
  //     document.getElementById('contactName').value = '';
  //     document.getElementById('contactEmail').value = '';
  //     document.getElementById('contactMessage').value = '';
  //     btn.textContent = 'SEND MESSAGE ▶';
  //     btn.disabled = false;
  //   })
  //   .catch(err => {
  //     statusEl.textContent = '> Error sending message. Please email directly.';
  //     statusEl.className = 'form-status error';
  //     btn.textContent = 'SEND MESSAGE ▶';
  //     btn.disabled = false;
  //   });
});
