# 22_k8sLocal

A small Express API in a local Kubernetes cluster (kind). Three pods answer.

## Needs

- Docker Desktop, running
- kind and kubectl (`kind --version`, `kubectl version --client`)
- Node 20 only if you want to run the app by hand

## Run

```bash
cd node/hworlds/22_k8sLocal

# 1. Build the image
docker build -t hw-k8s-demo:1 .

# 2. Make the cluster
kind create cluster --name hw --config kind-config.yaml

# 3. Put the image into the cluster
kind load docker-image hw-k8s-demo:1 --name hw

# 4. Start the app and the service
kubectl apply -f k8s/
kubectl get pods
```

## What you see

`kubectl get pods` shows three pods, `1/1` and `Running`.

Call the service from your host:

```bash
for i in $(seq 1 6); do curl -s http://localhost:30080; echo; done
```

Each answer is JSON. `hostname` changes between calls, because three pods share the work:

```json
{"message":"Hello from Kubernetes","hostname":"hw-k8s-demo-7c9f8d5b4-abcde","pid":1,"at":"2026-01-01T10:00:00.000Z"}
```

Scale down to one pod and call again:

```bash
kubectl scale deployment hw-k8s-demo --replicas=1
kubectl get pods
```

Clean up:

```bash
kind delete cluster --name hw
```
