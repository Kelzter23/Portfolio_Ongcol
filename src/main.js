import './styles.css';
import { profile, about, education, skills, projects, experience, achievements, contact, nav } from './data.js';

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const heading = (id, text) => `<div class="wrap"><h2 id="${id}-h">${esc(text)}</h2>`;

const timeline = (items) =>
  `<ol class="timeline">${items
    .map(
      (i) => `<li><p class="when">${esc(i.period)}</p>
        <div><h3>${esc(i.title)}</h3><p class="where">${esc(i.place)}</p>
        <ul>${i.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></div></li>`
    )
    .join('')}</ol>`;

function render() {
  $('#brand').textContent = profile.initials;
  $('#nav').innerHTML = nav.map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`).join('');

  $('#home').innerHTML = `<div class="wrap hero-grid">
    <div>
      <h1>${esc(profile.name)}</h1>
      <p class="lead">${esc(profile.headline)}</p>
      <p>${esc(profile.intro)}</p>
      <p class="cta"><a class="btn primary" href="#projects">View my projects</a><a class="btn" href="#contact">Contact me</a></p>
    </div>
    <figure class="portrait"><img src="${esc(profile.photo)}" alt="${esc(profile.photoAlt)}" width="480" height="560" fetchpriority="high" /></figure>
  </div>`;

  $('#about').innerHTML = `${heading('about', 'About me')}<div class="about-grid">
    <div class="prose">${about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    <dl class="facts">${about.facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join('')}</dl>
  </div></div>`;

  $('#education').innerHTML = `${heading('education', 'Education')}${timeline(education)}</div>`;

  $('#skills').innerHTML = `${heading('skills', 'Technical skills')}<div class="skill-grid">${skills
    .map((s) => `<div class="skill"><h3>${esc(s.group)}</h3><ul class="chips">${s.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`)
    .join('')}</div></div>`;

  $('#projects').innerHTML = `${heading('projects', 'Projects')}<div class="project-grid">${projects
    .map(
      (p) => `<article class="project">
        <img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="lazy" width="640" height="400" />
        <div class="body">
          <p class="status">${esc(p.status)}</p>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
          <ul class="chips">${p.tech.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          <p class="links">${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">Source code</a>` : ''}${
        p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Live demo</a>` : ''
      }</p>
        </div></article>`
    )
    .join('')}</div></div>`;

  $('#experience').innerHTML = `${heading('experience', 'Experience and achievements')}${timeline(experience)}
    <h3 class="sub">Achievements and certifications</h3>
    <ul class="achievements">${achievements.map((a) => `<li>${esc(a)}</li>`).join('')}</ul></div>`;

  $('#contact').innerHTML = `${heading('contact', 'Contact')}<div class="contact-grid">
    <div>
      <p class="lead">Have a question or an opportunity? Send a message and I will reply by email.</p>
      <p><a class="mail" href="mailto:${esc(contact.email)}">${esc(contact.email)}</a></p>
      <ul class="social">${contact.links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a></li>`).join('')}</ul>
    </div>
    <form id="form" novalidate>
      <div class="field"><label for="name">Name</label><input id="name" name="name" autocomplete="name" required minlength="2" maxlength="100" /><p class="err" id="name-e"></p></div>
      <div class="field"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" required /><p class="err" id="email-e"></p></div>
      <div class="field"><label for="message">Message</label><textarea id="message" name="message" rows="5" required minlength="10" maxlength="5000"></textarea><p class="err" id="message-e"></p></div>
      <div class="hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off" /></label></div>
      <button class="btn primary" type="submit" id="send">Send message</button>
      <p id="status" role="status" aria-live="polite"></p>
    </form></div></div>`;

  $('#footerText').textContent = `© ${new Date().getFullYear()} ${profile.name}`;
}

function setupNav() {
  const toggle = $('#navToggle');
  const nav = $('#nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  const links = [...nav.querySelectorAll('a')];
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.toggleAttribute('aria-current', a.getAttribute('href') === `#${en.target.id}`));
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  nav_ids().forEach((id) => io.observe(document.getElementById(id)));
}
const nav_ids = () => nav.map(([id]) => id);

function setupForm() {
  const form = $('#form');
  const status = $('#status');
  const btn = $('#send');
  const rules = {
    name: (v) => (v.trim().length >= 2 ? '' : 'Enter your name (at least 2 characters).'),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address, like name@example.com.'),
    message: (v) => (v.trim().length >= 10 ? '' : 'Write at least 10 characters.'),
  };
  const check = (k) => {
    const input = form.elements[k];
    const msg = rules[k](input.value);
    $(`#${k}-e`).textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (msg) input.setAttribute('aria-describedby', `${k}-e`);
    return !msg;
  };
  Object.keys(rules).forEach((k) => form.elements[k].addEventListener('blur', () => check(k)));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.className = '';
    const results = Object.keys(rules).map(check);
    if (results.includes(false)) {
      status.textContent = 'Fix the highlighted fields and send again.';
      status.className = 'bad';
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    btn.disabled = true;
    status.textContent = 'Sending…';
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Message not sent. Try again.');
      form.reset();
      status.textContent = 'Message sent. I will reply by email.';
      status.className = 'ok';
    } catch (err) {
      status.textContent = err.message || 'Message not sent. Try again or email me directly.';
      status.className = 'bad';
    } finally {
      btn.disabled = false;
    }
  });
}

render();
setupNav();
setupForm();
