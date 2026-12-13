# 18_mongo

MongoDB CRUD with Mongoose. One collection, four routes.

## Needs

- Node.js 20
- Docker for MongoDB 7

## Run

```bash
cd node/hworlds/18_mongo
docker compose up -d
npm install
npm start
```

Server: http://localhost:3018

## What you see

Create a user:

```bash
curl -s -X POST http://localhost:3018/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada","email":"ada@example.com"}'
```

```json
{ "name": "Ada", "email": "ada@example.com", "_id": "6740c1f2a1b2c3d4e5f60718", "createdAt": "2026-12-13T10:00:00.000Z", "updatedAt": "2026-12-13T10:00:00.000Z", "__v": 0 }
```

List users and delete one (use the `_id` from above):

```bash
curl -s http://localhost:3018/users
curl -s -X DELETE http://localhost:3018/users/6740c1f2a1b2c3d4e5f60718
```

```json
{ "deleted": "6740c1f2a1b2c3d4e5f60718" }
```

A missing field or a bad id gives a `400` answer, for example:

```json
{ "error": "User validation failed: email: Path `email` is required." }
```

Stop the database. The data stays in the `mongo_data` volume:

```bash
docker compose down
```
