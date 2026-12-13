// MinIO / S3 upload demo: upload a file, get a temporary link, list the files.
const express = require('express');
const multer = require('multer');
const crypto = require('crypto');
const {
  S3Client,
  CreateBucketCommand,
  PutObjectCommand,
  GetObjectCommand,
  ListObjectsV2Command,
} = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

const PORT = process.env.PORT || 3019;
const BUCKET = 'uploads';

const s3 = new S3Client({
  endpoint: process.env.MINIO_ENDPOINT || 'http://localhost:9000',
  region: 'us-east-1',
  credentials: {
    accessKeyId: process.env.MINIO_USER || 'minioadmin',
    secretAccessKey: process.env.MINIO_PASSWORD || 'minioadmin',
  },
  forcePathStyle: true, // MinIO needs path style: http://host/bucket/key
});

const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
});

// The SDK puts network errors in an AggregateError, so read the inner message.
function errorText(err) {
  if (err.message) return err.message;
  if (err.errors && err.errors[0]) return err.errors[0].message;
  return err.code || 'Unknown error';
}

// The bucket must exist before the first upload.
let bucketReady = false;
async function ensureBucket() {
  if (bucketReady) return;
  try {
    await s3.send(new CreateBucketCommand({ Bucket: BUCKET }));
    console.log(`Bucket "${BUCKET}" created`);
  } catch (err) {
    if (err.name !== 'BucketAlreadyOwnedByYou' && err.name !== 'BucketAlreadyExists') {
      throw err;
    }
  }
  bucketReady = true;
}

app.get('/', (req, res) => {
  res.type('html').send(`<!doctype html>
<html>
  <body style="font-family: sans-serif; max-width: 40rem; margin: 2rem auto">
    <h1>MinIO upload demo</h1>
    <form id="form">
      <input type="file" name="file" required />
      <button>Upload</button>
    </form>
    <p><a href="/files">List files</a></p>
    <pre id="out"></pre>
    <script>
      form.onsubmit = async (event) => {
        event.preventDefault();
        const res = await fetch('/upload', { method: 'POST', body: new FormData(form) });
        out.textContent = JSON.stringify(await res.json(), null, 2);
      };
    </script>
  </body>
</html>`);
});

app.post('/upload', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file in field "file"' });

  // Unique key: time plus a short random part, so two uploads never clash.
  const safeName = req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
  const key = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}-${safeName}`;

  try {
    await ensureBucket();
    await s3.send(
      new PutObjectCommand({
        Bucket: BUCKET,
        Key: key,
        Body: req.file.buffer,
        ContentType: req.file.mimetype,
      })
    );
    // A presigned URL works without login and stops working after 1 hour.
    const url = await getSignedUrl(
      s3,
      new GetObjectCommand({ Bucket: BUCKET, Key: key }),
      { expiresIn: 3600 }
    );
    res.json({ key, size: req.file.size, url });
  } catch (err) {
    res.status(500).json({ error: errorText(err) });
  }
});

app.get('/files', async (req, res) => {
  try {
    await ensureBucket();
    const data = await s3.send(new ListObjectsV2Command({ Bucket: BUCKET }));
    const files = (data.Contents || []).map((item) => ({
      key: item.Key,
      size: item.Size,
      lastModified: item.LastModified,
    }));
    res.json({ count: files.length, files });
  } catch (err) {
    res.status(500).json({ error: errorText(err), hint: 'Is the storage service on port 9000 running?' });
  }
});

app.listen(PORT, () => {
  console.log(`Open http://localhost:${PORT}`);
});
