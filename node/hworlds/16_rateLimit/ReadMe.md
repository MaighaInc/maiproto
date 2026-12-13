# 16_rateLimit

Request limit per IP address with express-rate-limit.

## Needs

- Node.js 20

## Run

```bash
cd node/hworlds/16_rateLimit
npm install
npm start
```

Server: http://localhost:3016

## What you see

In a second terminal, send 7 requests:

```bash
for i in $(seq 1 7); do curl -s -o /dev/null -w "%{http_code} " http://localhost:3016/api/ping; done
```

Output:

```
200 200 200 200 200 429 429
```

Wait 10 seconds, then the limit is open again. Each response has `RateLimit-*` headers:

```bash
curl -i http://localhost:3016/api/ping
```

The 429 body is:

```json
{ "error": "Too many requests. Wait 10 seconds and try again." }
```
