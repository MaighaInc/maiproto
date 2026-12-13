# maiproto

Maigha Prototypes - A collection of prototype projects demonstrating various technologies and architectures.

## Available Prototypes

### 1. User Management API (Node.js + PostgreSQL)

A full-stack REST API prototype built with Node.js and Prisma ORM for managing users. Features both local development and Docker-based deployments.

**Location**: `node/database/postgres/`

**Stack**:
- Runtime: Node.js 20
- ORM: Prisma
- Database: PostgreSQL 18
- Framework: Express.js
- Deployment: Docker & Docker Compose

**Features**:
- CRUD operations for user management
- Local development with hot-reload (nodemon)
- Containerized deployment with Docker Compose
- Prisma migrations for schema management
- RESTful API endpoints

**Quick Start**:
- Local: See [node/database/LOCAL.md](node/database/LOCAL.md) for setup instructions
- Docker: See [node/database/DOCKER.md](node/database/DOCKER.md) for Docker deployment

### 2. Hello World samples (`node/hworlds/`)

Small samples, one idea each. Every sample has its own `ReadMe.md` with the run commands.

**Needs and exact run commands for every prototype: [SETUP.md](SETUP.md).**

| Folder | What it shows |
|---|---|
| [01_rabbitQ](node/hworlds/01_rabbitQ) | RabbitMQ queues: work, fanout, direct, topic, dead letter, retry, priority |
| [02_bullMQ](node/hworlds/02_bullMQ) | BullMQ jobs on Redis |
| [03_kafka](node/hworlds/03_kafka) | Kafka without ZooKeeper (KRaft) |
| [03_kafka-zookeeper](node/hworlds/03_kafka-zookeeper) | Kafka with ZooKeeper |
| [04_grafana](node/hworlds/04_grafana) | Node app with Prometheus and Grafana |
| [05_fStack](node/hworlds/05_fStack) | React, Express, Kafka, Postgres, Redis and Grafana together |
| [06_fbauth](node/hworlds/06_fbauth) | Firebase login |
| [07_cors](node/hworlds/07_cors) | CORS with two ports |
| [08_prisma_migrations](node/hworlds/08_prisma_migrations) | Prisma migrations on PostgreSQL |
| [09_Prisma_client](node/hworlds/09_Prisma_client) | Prisma Client with SQLite |
| [10_redisPubSub](node/hworlds/10_redisPubSub) | Redis publish and subscribe |
| [11_websocket](node/hworlds/11_websocket) | Chat with Socket.IO in two browser tabs |
| [12_sse](node/hworlds/12_sse) | Server-Sent Events stream |
| [13_jwtAuth](node/hworlds/13_jwtAuth) | Login with a JSON Web Token |
| [14_graphql](node/hworlds/14_graphql) | Apollo GraphQL server |
| [15_cronJobs](node/hworlds/15_cronJobs) | Scheduled jobs with node-cron |
| [16_rateLimit](node/hworlds/16_rateLimit) | Request limit per IP address |
| [17_lruCache](node/hworlds/17_lruCache) | Cache with a size limit and a time limit |
| [18_mongo](node/hworlds/18_mongo) | MongoDB CRUD with Mongoose |
| [19_minioUpload](node/hworlds/19_minioUpload) | File upload to an S3-compatible store |
| [20_postgresListen](node/hworlds/20_postgresListen) | PostgreSQL LISTEN and NOTIFY |
| [21_otel](node/hworlds/21_otel) | OpenTelemetry traces in Jaeger |
| [22_k8sLocal](node/hworlds/22_k8sLocal) | The same app in a local Kubernetes cluster (kind) |
| [23_grpc](node/hworlds/23_grpc) | gRPC server and client |
| [24_eventSourcing](node/hworlds/24_eventSourcing) | Event sourcing on PostgreSQL |

## Getting Started

Each prototype has its own README with detailed setup and deployment instructions. Navigate to the prototype's directory to get started.

## License

MIT
