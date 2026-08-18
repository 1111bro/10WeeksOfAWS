const form = document.getElementById('checkin-form');
const status = document.getElementById('status');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const userId = document.getElementById('userId').value.trim();
  const subject = document.getElementById('subject').value.trim();

  status.textContent = 'Submitting...';
  status.className = '';

  try {
    const res = await fetch('/api/checkin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, subject }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || 'Something went wrong');
    }

    status.textContent = 'Checked in successfully.';
    status.className = 'success';
    form.reset();
  } catch (err) {
    status.textContent = err.message;
    status.className = 'error';
  }
});
