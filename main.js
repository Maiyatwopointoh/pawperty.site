{
  // Mobile menu
  const btn = document.querySelector('.menu');
  const nav = document.querySelector('nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  }

  // Footer year
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Contact form
  // To receive submissions by email, create a free form at https://formspree.io
  // and replace YOUR_FORM_ID in contact.html's form action with your form id.
  const form = document.getElementById('quote');
  const status = document.getElementById('status');
  if (form && status) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const action = form.getAttribute('action') || '';
      if (action.includes('YOUR_FORM_ID')) {
        status.textContent = 'Thanks! Online requests are being set up. For now, please email hello@pawperty.care with these details.';
        return;
      }
      status.textContent = 'Sending…';
      try {
        const res = await fetch(action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (res.ok) {
          form.reset();
          status.textContent = 'Thank you! Your request was received. We will be in touch soon.';
        } else {
          status.textContent = 'Something went wrong. Please email hello@pawperty.care instead.';
        }
      } catch {
        status.textContent = 'Could not send right now. Please email hello@pawperty.care instead.';
      }
    });
  }
}
