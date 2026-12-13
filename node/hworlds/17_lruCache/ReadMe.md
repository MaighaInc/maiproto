# 17_lruCache

In-memory LRU cache with a time limit (TTL). 3 entries, 10 seconds each.

## Needs

- Node.js 20

## Run

```bash
cd node/hworlds/17_lruCache
npm install
npm start
```

Server: http://localhost:3017

## What you see

The first call is slow (about 1 second). The second call is fast and comes from the cache:

```bash
curl -s http://localhost:3017/data/1
curl -s http://localhost:3017/data/1
```

```json
{ "id": "1", "value": "value for 1", "cached": false }
{ "id": "1", "value": "value for 1", "cached": true }
```

Add 4 keys. Key `1` is the least recently used, so it drops out:

```bash
for i in 1 2 3 4; do curl -s http://localhost:3017/data/$i; echo; done
curl -s http://localhost:3017/cache
```

```json
{ "max": 3, "ttlSeconds": 10, "keys": [
  { "key": "2", "ageSeconds": 2 },
  { "key": "3", "ageSeconds": 1 },
  { "key": "4", "ageSeconds": 0 }
] }
```

The console shows `HIT` and `MISS` lines and `Evicted key 1`. After 10 seconds a key expires and the next call for it is slow again.
