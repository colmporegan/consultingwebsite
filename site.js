
const form = document.getElementById('contact-form');
form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = form.querySelector('button');
  const status = document.getElementById('form-status');
  button.disabled = true;
  button.textContent = 'Sending…';
  status.hidden = false;
  status.textContent = '';
  try {
    const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('Submission failed');
    form.reset();
    status.textContent = 'Thanks, your request has been sent. I’ll reply to arrange your discovery call.';
  } catch {
    status.textContent = 'Your request could not be sent. Please try again or email colm@lighthouseaiconsulting.com.';
  } finally {
    button.disabled = false;
    button.textContent = 'Request a discovery call';
  }
});
const nav = document.getElementById('nav');
const toggle = nav.querySelector('.nav-toggle');
function closeMenu() { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); });
nav.querySelectorAll('#nav a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); toggle.focus(); } });

document.addEventListener('click', event => {
  if (!nav.contains(event.target)) closeMenu();
});
document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('service').value = link.dataset.service;
  });
});

const demo = document.querySelector('#demo');
if (demo) {
  function playDemo() {
    if (!demo.open) demo.showModal();
    demo.scrollTop = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    demo.querySelectorAll('.conversation p').forEach((message, index) => {
      message.getAnimations().forEach(animation => animation.cancel());
      if (!reduced) message.animate(
        [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
        { duration: 300, delay: index * 1900, fill: 'backwards' }
      );
    });
  }
  document.querySelectorAll('[aria-controls="demo"]').forEach(button => {
    button.addEventListener('click', playDemo);
  });
  demo.querySelector('.replay').addEventListener('click', playDemo);
  demo.querySelector('a').addEventListener('click', () => demo.close());
}
