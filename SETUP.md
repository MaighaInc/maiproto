# Setup Guide

Short guide to run each prototype on your computer.

## Common requirements

- **Node.js 20 LTS** (the Docker images use Node 18 or 20).
- **npm** (comes with Node.js).
- **Docker Desktop** for the prototypes that use a broker, database or dashboard.
- `.env` files are not in Git. Create them from the steps below.

Run `npm install` inside the prototype folder, not at the repo root. Each folder has its own `package.json`.

## Summary

| Folder | What it shows | Needs |
|---|---|---|
| `node/database/postgres` | REST API for users (Express + Prisma) | Node 20, PostgreSQL 18, Docker optional |
| `node/hworlds/01_rabbitQ` | RabbitMQ queue patterns | Node 20, RabbitMQ (Docker) |
| `node/hworlds/02_bullMQ` | BullMQ job queues | Node 20, Redis (Docker) |
| `node/hworlds/03_kafka` | Kafka without ZooKeeper (KRaft) | Node 20, Kafka (Docker) |
| `node/hworlds/03_kafka-zookeeper` | Kafka with ZooKeeper | Node 20, Kafka + ZooKeeper (Docker) |
| `node/hworlds/04_grafana` | Node app with Prometheus and Grafana | Docker only |
| `node/hworlds/05_fStack` | React + Express + Kafka + Postgres + Redis + Grafana | Docker only |
| `node/hworlds/06_fbauth` | Firebase authentication (React + Express) | Node 20, Firebase project |
| `node/hworlds/07_cors` | CORS with two ports | Node 20 only |
| `node/hworlds/08_prisma_migrations` | Prisma migrations for PostgreSQL | Node 20, PostgreSQL 18 (Docker) |
| `node/hworlds/09_Prisma_client/SQLite` | Prisma Client full example | Node 20 only (SQLite file) |
| `node/hworlds/10_redisPubSub` | Redis publish/subscribe | Node 20, Redis (Docker) |
| `node/hworlds/11_websocket` | Chat with Socket.IO in two tabs | Node 20 only |
| `node/hworlds/12_sse` | Server-Sent Events stream | Node 20 only |
| `node/hworlds/13_jwtAuth` | Login with a JSON Web Token | Node 20 only |
| `node/hworlds/14_graphql` | Apollo GraphQL server | Node 20 only |
| `node/hworlds/15_cronJobs` | Scheduled jobs with node-cron | Node 20 only |
| `node/hworlds/16_rateLimit` | Request limit per IP | Node 20 only |
| `node/hworlds/17_lruCache` | Cache with limit and TTL | Node 20 only |
| `node/hworlds/18_mongo` | MongoDB CRUD with Mongoose | Node 20, MongoDB (Docker) |
| `node/hworlds/19_minioUpload` | File upload to an S3 store | Node 20, MinIO (Docker) |
| `node/hworlds/20_postgresListen` | Postgres LISTEN and NOTIFY | Node 20, PostgreSQL (Docker) |
| `node/hworlds/21_otel` | Traces in Jaeger | Docker only |
| `node/hworlds/22_k8sLocal` | App in a local Kubernetes cluster | Docker, kind, kubectl |
| `node/hworlds/23_grpc` | gRPC server and client | Node 20 only |
| `node/hworlds/24_eventSourcing` | Event sourcing on PostgreSQL | Node 20, PostgreSQL (Docker) |

## 1. `node/database/postgres` — user API

Needs Node 20 and PostgreSQL 18 on port **5532**. You can use an installed PostgreSQL or Docker.

```bash
cd node/database/postgres
npm install
# create .env with:
# DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5532/testdb"
# NODE_ENV="development"
# PORT=3000
npx prisma migrate dev
npx prisma generate
npm run dev
```

API: http://localhost:3000

Docker way (Postgres, replica, PgBouncer, API). The compose file reads many values from `.env` (database name, user, password, ports, `DATABASE_URL`). See `docs/DOCKER.md`.

```bash
cd node/database/postgres
docker compose --profile dev build --no-cache
docker compose --profile dev up
# add --profile redis to the up command to also start Redis
```

More detail: `docs/LOCAL.md` and `docs/DOCKER.md`.

## 2. `node/hworlds/01_rabbitQ` — RabbitMQ patterns

Needs Node 20 and RabbitMQ in Docker.

```bash
cd node/hworlds/01_rabbitQ
docker compose up -d
npm install
```

Dashboard: http://localhost:15672 (user `guest`, password `guest`).

Run each pattern in two terminals (`folder/file.js`):

```bash
node 01workQ/wconsumer.js          # terminal A
node 01workQ/wproducer.js Task1    # terminal B
```

| Pattern | Commands |
|---|---|
| Fanout | `node 02fanout/sub.js` and `node 02fanout/pub.js` |
| Direct | `node 03direct/directsub.js error` and `node 03direct/directpub.js error` |
| Topic | `node 04topic/tsub.js "user.*"` and `node 04topic/tpub.js user.created` |
| Dead letter | `node 05dlq/dlq.js`, then send with `node 01workQ/wproducer.js` |
| Retry | `node 06retry/retry.js`, then send with `node 01workQ/wproducer.js` |
| Priority | `node 07priority/priority.js` |

Note: `ReadMe.md` shows old `src/...` paths. Use the numbered folders above.

## 3. `node/hworlds/02_bullMQ` — BullMQ jobs

Needs Node 20 and Redis on `127.0.0.1:6379`.

```bash
docker run -d --name redis -p 6379:6379 redis:7-alpine

cd node/hworlds/02_bullMQ
npm install
npm run start:work       # worker in one terminal
node Queue/workQueue.js  # add jobs in another terminal
```

Other scripts: `npm run start:pubsub1`, `start:pubsub2`, `start:routing`, `start:delayed`. Queues: `Queue/pubsubQueue.js`, `Queue/routingQueue.js`, `Queue/delayedQueue.js`, `Queue/priorityQueue.js`.

## 4. `node/hworlds/03_kafka` — Kafka (KRaft)

Needs Node 20 and Kafka in Docker. Broker: `localhost:9092`.

```bash
cd node/hworlds/03_kafka
docker compose up -d
npm install
node consumer.js    # terminal A
node producer.js "Hello from me!"   # terminal B
```

The folders `01partitions` to `05replay` each have their own `producer.js` and `consumer.js`.

## 5. `node/hworlds/03_kafka-zookeeper` — Kafka with ZooKeeper

Needs Node 20 and Kafka + ZooKeeper in Docker. Broker: `localhost:9093`. You can run this next to the KRaft stack.

```bash
cd node/hworlds/03_kafka-zookeeper
docker compose up -d
npm install
node consumer.js
node producer.js
```

## 6. `node/hworlds/04_grafana` — metrics stack

Needs Docker only. The app image uses Node 18.

```bash
cd node/hworlds/04_grafana
docker compose up --build
```

| Service | URL |
|---|---|
| App | http://localhost:3001 |
| Prometheus | http://localhost:9090 |
| Grafana | http://localhost:3000 |

## 7. `node/hworlds/05_fStack` — full stack

Needs Docker only. It starts Postgres, Kafka, Redis, the backend, the React frontend, Prometheus and Grafana.

```bash
cd node/hworlds/05_fStack
docker compose build --no-cache
docker compose up
```

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:4000 |
| Prometheus | http://localhost:9090 |
| Grafana | http://localhost:3001 (admin / admin) |

To run the backend without Docker, set `POSTGRES_HOST`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `KAFKA_BROKER=localhost:9092` and `REDIS_HOST=localhost`, then run `npm start` in `bend/` and `npm start` in `fend/`.

## 8. `node/hworlds/06_fbauth` — Firebase login

Needs Node 20, a Firebase project and a service account key JSON file.

```bash
cd node/hworlds/06_fbauth/backend
npm install
# create .env with:
# PORT=5000
# FIREBASE_SERVICE_ACCOUNT=../maiproto-firebase.json
npm start
```

```bash
cd node/hworlds/06_fbauth/frontend
npm install
npm start
```

Frontend: http://localhost:3000. Backend: http://localhost:5000. The Firebase web config is in `frontend/src/firebase.js`.

## 9. `node/hworlds/07_cors` — CORS example

Needs Node 20 only. The server runs on port 5000 and allows only `http://localhost:3002`.

```bash
cd node/hworlds/07_cors
npm install
npm start                  # terminal A, port 5000
npx serve -l 3002 .        # terminal B, page on port 3002
```

Open http://localhost:3002 and click **Fetch Data**.

## 10. `node/hworlds/08_prisma_migrations` — Prisma migrations

Needs Node 20 and PostgreSQL 18. The script starts a Docker container and maps port **5433**.

```bash
cd node/hworlds/08_prisma_migrations
bash scripts/start-postgres.sh
npm install
cp .env.example .env
# set in .env:
# DATABASE_URL="postgresql://upsilon:upsilontaxpro@localhost:5433/upsilondb?schema=public"
npm run init
```

Daily commands: `npm run migrate:dev`, `npm run migrate:status`, `npm run studio`.

## 11. `node/hworlds/09_Prisma_client/SQLite` — Prisma Client

Needs Node 20 only. The database is the SQLite file `prisma/dev.db`, which Git ignores, so create it first.

```bash
cd node/hworlds/09_Prisma_client/SQLite
npm install
npx prisma migrate deploy
npx prisma generate
node index.js
```

## 12. `node/hworlds/10_redisPubSub` — Redis publish/subscribe

Needs Node 20 and Redis on `127.0.0.1:6379`.

```bash
cd node/hworlds/10_redisPubSub
docker compose up -d
npm install
node sub.js            # terminal A
node pub.js "Hello"    # terminal B
```

Terminal A prints each message. Run `node pub.js "Second message"` again to send more.

## 13. `node/hworlds/11_websocket` — Socket.IO chat

Needs Node 20 only.

```bash
cd node/hworlds/11_websocket
npm install
npm start
```

Open http://localhost:3011 in two tabs. Type in one tab and press **Send**. Both tabs show the message and the client count.

## 14. `node/hworlds/12_sse` — Server-Sent Events

Needs Node 20 only.

```bash
cd node/hworlds/12_sse
npm install
npm start
```

Open http://localhost:3012 and click **Start**. A new line comes every 2 seconds. Without a browser: `curl -N http://localhost:3012/events`.

## 15. `node/hworlds/13_jwtAuth` — JSON Web Token login

Needs Node 20 only. Users: `alice` / `secret`, `bob` / `hunter2`.

```bash
cd node/hworlds/13_jwtAuth
npm install
npm start
```

Open http://localhost:3013 for the login form. Or use curl:

```bash
TOKEN=$(curl -s -X POST http://localhost:3013/login \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"secret"}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')
curl -s http://localhost:3013/profile -H "Authorization: Bearer $TOKEN"
```

The last call returns the user. Without the token you get `401`. Set `JWT_SECRET` to use your own key.

## 16. `node/hworlds/14_graphql` — Apollo GraphQL

Needs Node 20 only.

```bash
cd node/hworlds/14_graphql
npm install
npm start
```

Open http://localhost:3014 for the Apollo Sandbox. Example query:

```bash
curl -s http://localhost:3014/ -H "Content-Type: application/json" \
  -d '{"query":"{ books { id title author } }"}'
```

## 17. `node/hworlds/15_cronJobs` — scheduled jobs

Needs Node 20 only. No port.

```bash
cd node/hworlds/15_cronJobs
npm install
npm start
```

A job prints a heartbeat every 5 seconds. Press Ctrl+C to stop.

## 18. `node/hworlds/16_rateLimit` — request limit per IP

Needs Node 20 only.

```bash
cd node/hworlds/16_rateLimit
npm install
npm start
```

Send 7 requests:

```bash
for i in $(seq 1 7); do curl -s -o /dev/null -w "%{http_code} " http://localhost:3016/api/ping; done
```

Answers: `200 200 200 200 200 429 429`. Wait 10 seconds to reset the limit.

## 19. `node/hworlds/17_lruCache` — cache with limit and TTL

Needs Node 20 only. The cache holds 3 keys for 10 seconds.

```bash
cd node/hworlds/17_lruCache
npm install
npm start
```

```bash
curl -s http://localhost:3017/data/1   # cached: false, slow
curl -s http://localhost:3017/data/1   # cached: true, fast
curl -s http://localhost:3017/cache
```

## 20. `node/hworlds/18_mongo` — MongoDB CRUD

Needs Node 20 and MongoDB 7 in Docker.

```bash
cd node/hworlds/18_mongo
docker compose up -d
npm install
npm start
```

```bash
curl -s -X POST http://localhost:3018/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada","email":"ada@example.com"}'
curl -s http://localhost:3018/users
```

Stop the database with `docker compose down`.

## 21. `node/hworlds/19_minioUpload` — file upload to an S3 store

Needs Node 20 and the storage service in Docker.

```bash
cd node/hworlds/19_minioUpload
docker compose up -d
npm install
npm start
```

Open http://localhost:3019 and upload a file. The page returns a link that works for 1 hour. Console: http://localhost:9001 (`minioadmin` / `minioadmin`).

Note: MinIO stopped publishing Docker images. The compose file uses `pgsty/silo`, a fork with the same S3 API and the same console. The code also works with MinIO.

## 22. `node/hworlds/20_postgresListen` — LISTEN and NOTIFY

Needs Node 20 and PostgreSQL in Docker on port **5434**.

```bash
cd node/hworlds/20_postgresListen
docker compose up -d
npm install
node listener.js    # terminal A
node notifier.js    # terminal B
```

Terminal A prints each message at once. There is no polling.

## 23. `node/hworlds/21_otel` — traces in Jaeger

Needs Docker only.

```bash
cd node/hworlds/21_otel
docker compose up --build
```

| Service | URL |
|---|---|
| App | http://localhost:3021/work |
| Jaeger UI | http://localhost:16686 |

In Jaeger set **Service** to `hw-otel-demo` and click **Find Traces**.

## 24. `node/hworlds/22_k8sLocal` — local Kubernetes with kind

Needs Docker, kind and kubectl. Run `kind --version` and `kubectl version --client` first.

```bash
cd node/hworlds/22_k8sLocal
docker build -t hw-k8s-demo:1 .
kind create cluster --name hw --config kind-config.yaml
kind load docker-image hw-k8s-demo:1 --name hw
kubectl apply -f k8s/
kubectl get pods
```

Call the app 6 times. The `hostname` changes, because 3 pods share the work:

```bash
for i in $(seq 1 6); do curl -s http://localhost:30080; echo; done
```

Clean up with `kind delete cluster --name hw`.

## 25. `node/hworlds/23_grpc` — gRPC server and client

Needs Node 20 only. Server port **50051**.

```bash
cd node/hworlds/23_grpc
npm install
node server.js        # terminal A
node client.js Ada    # terminal B
```

Terminal B prints `Hello Ada, from gRPC`.

## 26. `node/hworlds/24_eventSourcing` — event sourcing

Needs Node 20 and PostgreSQL in Docker on port **5435**.

```bash
cd node/hworlds/24_eventSourcing
docker compose up -d
npm install
npm run append     # add 3 events
npm run rebuild    # replay them into a balance
```

Run `append` and `rebuild` again to see the balance grow. `npm run reset` drops the table.
