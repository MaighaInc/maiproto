# Beginner guide v2

A short path from nothing to your first working samples. The pictures show what you should see.

Version 1 was text only. This version adds diagrams: what runs where, what you get, and why.

## What you need

- Node.js 20 or later
- A terminal
- A browser

Docker is needed for 7 of the samples. You can skip them at first.

## Step 1 — Check Node

```bash
node --version
```

You should see `v20`, `v22` or `v24`. If the command is not found, install Node from nodejs.org and open a new terminal.

## Step 2 — Get the code

```bash
git clone YOUR-REPO-URL maiproto
cd maiproto
```

Two files help you:

- `SETUP.md` — every sample, what it needs, and the exact commands.
- `README.md` — the front page with the list of samples.

## Step 3 — Pick a sample

Start on the left. Green needs only Node.js.

![Samples grouped by what they need](images/06-folders.svg)

## Step 4 — The same four steps every time

![Open the folder, install, start, open the page](images/05-run-steps.svg)

The first start takes about 20 seconds because npm downloads the packages. After that it starts at once.

## Step 5 — First sample: a chat in two tabs

```bash
cd node/hworlds/11_websocket
npm install
npm start
```

The terminal says:

```text
Chat on http://localhost:3011
```

Open http://localhost:3011 in two tabs. Type a message in one tab and press **Send**.

![Two tabs show the same message, both connected to one server](images/01-two-tabs.svg)

What you see:

- The text appears in both tabs.
- The page says `2 clients connected`.
- Close one tab and the other tab says `1`.

That is the point of a WebSocket: the connection stays open after the first request, so the server can send without a new request.

![Tab A sends to the server, the server sends to tab A and tab B](images/02-websocket-flow.svg)

Stop the server with Ctrl+C and start it again. The pages reconnect by themselves. You did not write that code. The library did it.

## Step 6 — Second sample: a limit you can see

```bash
cd ../16_rateLimit
npm install
npm start
```

In a second terminal:

```bash
for i in $(seq 1 7); do curl -s -o /dev/null -w "%{http_code} " http://localhost:3016/api/ping; done
```

You get:

```text
200 200 200 200 200 429 429
```

![Five requests pass, the sixth and seventh get 429](images/03-rate-limit.svg)

Five requests pass. Two fail, because the rule is 5 requests in 10 seconds.

Wait 10 seconds and send again. The first request works.

This is why you sometimes see a `429` error on a web site. It is not a bug. It is a limit.

## Step 7 — Third sample: a cache

```bash
cd ../17_lruCache
npm install
npm start
```

Call the same URL twice:

```bash
curl -s http://localhost:3017/data/1; echo
curl -s http://localhost:3017/data/1; echo
```

The first answer says `"cached":false` and takes about a second. The second says `"cached":true` and is fast.

Now ask for four different keys, `1` to `4`. The cache holds three. The oldest key leaves.

![The cache holds three keys, adding key4 pushes key1 out](images/04-lru-cache.svg)

## Step 8 — Samples that need Docker

Start Docker Desktop first. Then open a sample folder and start its container:

```bash
cd ../10_redisPubSub
docker compose up -d
docker compose ps
```

Wait until `ps` shows `running`. Then run the sample in two terminals:

```bash
node sub.js      # terminal 1
node pub.js "Hello"   # terminal 2
```

Terminal 1 prints the message. Terminal 2 sends it. One process talks to another.

Stop the container when you finish:

```bash
docker compose down
```

If a request fails with `connection refused`, the container is not ready yet. Wait 10 seconds and try again.

## Step 9 — When it fails

| Message | What it means | What to do |
|---|---|---|
| `EADDRINUSE` | The port is already in use | Stop the other program, or start with another port: `PORT=3012 npm start` |
| `ECONNREFUSED` | Nothing listens on that port | The sample or the container is not running |
| `Cannot find module 'express'` | The packages are not installed | Run `npm install` in that folder |
| `401` | No token, or a bad token | Log in first, then use the token |
| `429` | Too many requests | Wait, then send again |
| `docker: command not found` | Docker is not installed | Install Docker Desktop, or skip that sample |
| `port is already allocated` | Another container uses that port | `docker compose down` in the other folder |

## Step 10 — Three changes to try

You learn more from one change than from ten videos.

1. In `11_websocket`, find `slice(0, 200)` in `server.js`. Change 200 to 5. Restart. Send a long message.
2. In `16_rateLimit`, find the limit. Change it to 2 requests in 60 seconds. Run the loop again.
3. In `17_lruCache`, change the size to 2 and the time to 30 seconds. Watch which key leaves first.

## Step 11 — Where to go next

- `SETUP.md` — all 25 samples and their commands.
- `docs/content/post-15-small-projects.md` — the post that lists the samples.
- `docs/content/video-01-websocket.md` — the video script for sample 11.
- `node/hworlds/<folder>/ReadMe.md` — the short notes for one sample.

## Port map

| Port | Sample |
|---|---|
| 3011 | 11_websocket |
| 3012 | 12_sse |
| 3013 | 13_jwtAuth |
| 3014 | 14_graphql |
| 3016 | 16_rateLimit |
| 3017 | 17_lruCache |
| 3018 | 18_mongo |
| 3019 | 19_minioUpload |
| 3021 | 21_otel |
| 30080 | 22_k8sLocal (NodePort) |
| 50051 | 23_grpc |
| 6379 | Redis container |
| 5434 | Postgres for 20_postgresListen |
| 5435 | Postgres for 24_eventSourcing |
| 27017 | MongoDB container |
| 9000 / 9001 | File storage API and console |

Samples 15_cronJobs and 24_eventSourcing open no page. They print in the terminal.
