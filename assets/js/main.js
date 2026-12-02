const email = document.querySelector('#contact-email');
const copy = document.querySelector('[data-copy-email]');
if (email && copy && navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      status.textContent = 'Email address copied.';
    } catch {
      status.textContent = 'Select the email address to copy it.';
    }
  });
}

