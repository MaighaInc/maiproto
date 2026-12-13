# Post: 15 small projects that teach one idea each

Ready to publish. Replace `YOUR-REPO-URL` and the `@yourname` handle before you post.

---

## Title

**15 small projects that teach one idea each (copy, run, done)**

Alternative titles:
- I built 15 tiny projects instead of one big one. It is a better way to learn.
- 15 folders, 15 lessons: WebSocket, JWT, cache, gRPC and more

## Cover image

Two browser tabs, the same chat message in both. Add the text: "30 lines. No refresh."

## Body

Most tutorials build one big app. You learn a lot of things at once, and when it breaks you cannot tell which part broke.

I did the opposite. Fifteen small folders. Each one shows one idea. Each one starts with `npm install` and one `npm start`. Most finish in under a minute.

This is what is inside.

### The list

| Folder | One idea | Time |
|---|---|---|
| `10_redisPubSub` | One process sends, another receives | 1 min |
| `11_websocket` | A message reaches every open tab | 30 s |
| `12_sse` | The server pushes updates over one response | 30 s |
| `13_jwtAuth` | Log in, get a token, call a protected route | 1 min |
| `14_graphql` | One endpoint, two queries, one mutation | 1 min |
| `15_cronJobs` | A job that runs on a schedule | 15 s |
| `16_rateLimit` | Why the sixth request fails | 10 s |
| `17_lruCache` | A cache that drops the oldest key | 1 min |
| `18_mongo` | Create, list and delete with Mongoose | 1 min |
| `19_minioUpload` | Upload a file, get a temporary link | 1 min |
| `20_postgresListen` | Postgres tells you when data changes | 10 s |
| `21_otel` | See one slow request as a trace | 2 min |
| `22_k8sLocal` | Three pods answer one URL | 5 min |
| `23_grpc` | A server and a client share one `.proto` file | 30 s |
| `24_eventSourcing` | Facts first, state second | 1 min |

### Start with these three

Three of them need no database and no Docker. Only Node.js 20.

**1. A live chat in two tabs** (`11_websocket`)

```bash
git clone YOUR-REPO-URL maiproto
cd maiproto/node/hworlds/11_websocket
npm install
npm start
```

Open http://localhost:3011 in two tabs. Type in one tab and press **Send**. The text appears in both tabs. The page also shows how many clients are connected.

Close a tab. The other tab counts down. That is the whole idea of a WebSocket: the connection stays open, so the server can talk first.

**2. A request limit you can see** (`16_rateLimit`)

```bash
cd node/hworlds/16_rateLimit
npm install
npm start
```

```bash
for i in $(seq 1 7); do curl -s -o /dev/null -w "%{http_code} " http://localhost:3016/api/ping; done
```

```text
200 200 200 200 200 429 429
```

Five requests pass. Two fail. Wait 10 seconds and the limit is open again. Now you know what a 429 answer means when you meet one in real life.

**3. The same data, two answers** (`17_lruCache`)

Call `/data/1` twice. The first call is slow and says `cached: false`. The second is fast and says `cached: true`. Add a fourth key and the oldest one drops out. That is a cache in 80 lines.

### Then go deeper

Some samples need one service in Docker:

- `10_redisPubSub`, `20_postgresListen` — a broker or database that pushes messages
- `18_mongo`, `24_eventSourcing` — real storage, real queries
- `19_minioUpload` — files in an S3-compatible store
- `21_otel` — a trace you can click in Jaeger
- `22_k8sLocal` — three pods behind one URL with kind

Each folder has a `ReadMe.md` with the exact commands. One guide lists every sample and what it needs: `SETUP.md`.

### Why small works

- You can finish a lesson in one sitting.
- When it breaks, only one thing is broken.
- You can compare two samples side by side. Rate limit and cache use the same 30 lines of Express.
- You can copy one folder into your own project.

### Your turn

Pick one. Run it. Change one line. Say what happens.

Which sample do you want next? Tell me and I will build it.

---

`@yourname` · repo: `YOUR-REPO-URL` · setup guide: `SETUP.md`

## Notes before you publish

- Do not say "I tested all of them" unless you ran the Docker samples on your machine. The safe line is: "Each folder has the commands."
- Add one screenshot per sample section. Screenshots get more clicks than code blocks.
- Keep the command blocks copy-paste safe. Do not add `$` in front of commands.
