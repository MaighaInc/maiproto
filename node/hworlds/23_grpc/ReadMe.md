# 23_grpc

A gRPC server and client that share one `.proto` file.

## Needs

- Node.js 20

## Run

```bash
cd node/hworlds/23_grpc
npm install
```

Terminal A:

```bash
node server.js
```

Terminal B:

```bash
node client.js Ada
```

## What you see

Terminal A:

```
gRPC server on port 50051. Press Ctrl+C to stop.
Request from: Ada
```

Terminal B:

```
Hello Ada, from gRPC
```

Without a name, the client uses `World`: `node client.js`
