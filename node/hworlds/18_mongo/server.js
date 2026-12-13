const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3018;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/hw_mongo';

app.use(express.json());

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);

// Create one user.
app.post('/users', async (req, res) => {
  const user = await User.create({ name: req.body.name, email: req.body.email });
  res.status(201).json(user);
});

// List all users, newest first.
app.get('/users', async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json(users);
});

// Read one user.
app.get('/users/:id', async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

// Delete one user.
app.delete('/users/:id', async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ deleted: user._id });
});

// A bad id or a missing field becomes a 400 answer.
app.use((err, req, res, next) => {
  res.status(400).json({ error: err.message });
});

mongoose
  // Stop after 5 seconds if the database is not there.
  .connect(MONGO_URL, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log(`Connected to MongoDB: ${MONGO_URL}`);
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error(`Could not connect to MongoDB at ${MONGO_URL}`);
    console.error(err.message);
    console.error('Start MongoDB with: docker compose up -d');
    process.exit(1);
  });
