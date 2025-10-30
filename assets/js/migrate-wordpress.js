document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('migrateForm');
  if (!form) return;

  const successEl = document.querySelector('.msg-success');
  const errorEl = document.querySelector('.msg-error');

  function showSuccess(msg) {
    if (successEl) {
      successEl.textContent = msg;
      successEl.style.display = 'block';
    } else {
      alert(msg);
    }
    if (errorEl) errorEl.style.display = 'none';
  }
  function showError(msg) {
    if (errorEl) {
      errorEl.textContent = msg;
      errorEl.style.display = 'block';
    } else {
      alert(msg);
    }
    if (successEl) successEl.style.display = 'none';
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const formData = new FormData(form);
    const payload = {
      site_url: formData.get('site_url'),
      admin_id: formData.get('admin_id'),
      admin_password: formData.get('admin_password'),
      email: formData.get('email')
    };

    try {
      const resp = await fetch('http://localhost:2369/ghost/#/analytics', {
        method: 'POST',
        credentials: 'omit',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await resp.json();
      if (resp.ok && data.success) {
        showSuccess(data.message || 'Submitted successfully.');
        form.reset();
      } else {
        // display server validation messages if any
        if (data.errors && Array.isArray(data.errors)) {
          showError(data.errors.map(e => e.msg).join('; '));
        } else {
          showError(data.message || 'Submission failed.');
        }
      }
    } catch (err) {
      console.error(err);
      showError('Network or server error, try again later.');
    }
  });
});
