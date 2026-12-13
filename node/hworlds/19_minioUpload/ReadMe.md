# 19_minioUpload

Upload a file to an S3-compatible store (MinIO), get a temporary link, list the files.

## Needs

- Node.js 20
- Docker

Note: MinIO no longer publishes Docker images. The compose file uses `pgsty/silo`, a maintained fork with the same S3 API, the same environment variables and the same web console. The code works with MinIO too.

## Run

```bash
cd node/hworlds/19_minioUpload
docker compose up -d
npm install
npm start
```

## What you see

Open http://localhost:3019 and upload a file. The page shows a JSON reply:

```json
{
  "key": "1765541203123-9f3c1a2b-report.txt",
  "size": 24,
  "url": "http://localhost:9000/uploads/1765541203123-9f3c1a2b-report.txt?X-Amz-Algorithm=..."
}
```

Open the `url` to download the file. It stops working after 1 hour.

List the files: http://localhost:3019/files

Storage console: http://localhost:9001 (user `minioadmin`, password `minioadmin`). The bucket `uploads` holds the objects.

Stop MinIO: `docker compose down`
