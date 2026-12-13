# 10_redisPubSub

Shows Redis publish/subscribe: one process sends a message, another receives it.

## Needs

- Node.js 20
- Redis on `127.0.0.1:6379`. Start it with Docker:

```bash
docker compose up -d
```

## Run

```bash
cd node/hworlds/10_redisPubSub
npm install
node sub.js            # terminal A: stays open
node pub.js "Hello"    # terminal B: sends one message
```

Run `node pub.js` again with another text. Press Ctrl+C in terminal A to stop.

## What you see

Terminal A:

```
Connected to redis://127.0.0.1:6379
Waiting for messages on #news  (Ctrl+C to stop)
[#news] Hello
[#news] Second message
```

Terminal B:

```
Published to #news: Hello
Receivers: 1
```

`Receivers` is the number of subscribers that got the message.
