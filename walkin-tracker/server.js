require('dotenv').config();
const path = require('path');
const express = require('express');
const { appendCheckIn } = require('./lib/sheets');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/checkin', async (req, res) => {
  const userId = (req.body.userId || '').trim();
  const subject = (req.body.subject || '').trim();

  if (!userId || !subject) {
    return res.status(400).json({ error: 'userId and subject are required' });
  }

  try {
    await appendCheckIn({ userId, subject });
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error('Failed to append check-in to Google Sheet:', err.message);
    res.status(502).json({ error: 'Failed to record check-in' });
  }
});

app.listen(PORT, () => {
  console.log(`Walk-in tracker listening on http://localhost:${PORT}`);
});
