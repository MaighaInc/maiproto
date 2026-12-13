const express = require('express');
const { rateLimit } = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3016;

// Allow 5 requests per 10 seconds for each IP address.
const limiter = rateLimit({
  windowMs: 10 * 1000,
  limit: 5,
  standardHeaders: 'draft-8', // Send RateLimit-* headers.
  legacyHeaders: false,
  message: { error: 'Too many requests. Wait 10 seconds and try again.' },
});

// Apply the limit to /api routes only.
app.use('/api', limiter);

let count = 0;

app.get('/api/ping', (req, res) => {
  count += 1;
  res.json({ ok: true, count });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Limit: 5 requests per 10 seconds per IP');
});
