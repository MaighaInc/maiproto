const express = require('express');

const app = express();
const PORT = process.env.PORT || 3017;

const MAX = 3; // Keep 3 entries.
const TTL_MS = 10 * 1000; // Each entry lives 10 seconds.

// Map keeps insertion order. The first key is the least recently used.
const cache = new Map();
let hits = 0;
let misses = 0;

function get(key) {
  const item = cache.get(key);
  if (!item) return undefined;

  if (Date.now() - item.at > TTL_MS) {
    cache.delete(key);
    return undefined;
  }

  // Move the key to the end: it is now the most recently used.
  cache.delete(key);
  cache.set(key, item);
  return item.value;
}

function set(key, value) {
  cache.delete(key);
  cache.set(key, { value, at: Date.now() });

  if (cache.size > MAX) {
    const oldest = cache.keys().next().value;
    cache.delete(oldest);
    console.log(`Evicted key ${oldest}`);
  }
}

// Stand-in for a slow database or API call.
function slowSource(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`value for ${id}`), 1000);
  });
}

app.get('/data/:id', async (req, res) => {
  const key = req.params.id;
  const found = get(key);

  if (found !== undefined) {
    hits += 1;
    console.log(`HIT  ${key}`, { hits, misses });
    return res.json({ id: key, value: found, cached: true });
  }

  misses += 1;
  console.log(`MISS ${key}`, { hits, misses });
  const value = await slowSource(key); // Takes about 1 second.
  set(key, value);
  res.json({ id: key, value, cached: false });
});

app.get('/cache', (req, res) => {
  const now = Date.now();
  res.json({
    max: MAX,
    ttlSeconds: TTL_MS / 1000,
    keys: [...cache.entries()].map(([key, item]) => ({
      key,
      ageSeconds: Math.round((now - item.at) / 1000),
    })),
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
