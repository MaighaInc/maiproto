# 21_otel

OpenTelemetry traces from a small Express API, sent to Jaeger.

## Needs

- Docker Desktop (the app runs in a container)
- Node 20 only if you want to run the app by hand

## Run

```bash
cd node/hworlds/21_otel
docker compose up --build
```

Before you start Jaeger, you do not need an account. Everything stays on your computer.

## What you see

1. Open http://localhost:3021/work a few times.
   The answer is JSON, for example `{"ok":true,"nested":{"service":"hw-otel-demo",...}}`.
2. Open http://localhost:16686 (Jaeger UI).
3. Set **Service** to `hw-otel-demo` and click **Find Traces**.
4. Click a trace. You see the `/work` span and the inner `/` span in the same trace.

The console shows `Tracing on. Service "hw-otel-demo" sends spans to ...` when the app starts.

Stop with Ctrl+C, then `docker compose down`.
