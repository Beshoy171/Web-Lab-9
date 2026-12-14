const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());

mongoose.connect('mongodb+srv://muhamedsalah67_db_user@lab9web.gaikdmv.mongodb.net/minitwitter')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Connection error:', err));

const postSchema = new mongoose.Schema({
  content: { type: String, required: true },
  comments: [{ text: String }]
});
const Post = mongoose.model('Post', postSchema);

// GET all posts
app.get('/posts', async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

// GET single post
app.get('/posts/:id', async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  res.json(post);
});

// POST create a post
app.post('/posts', async (req, res) => {
  const { content } = req.body;
  if (!content) return res.status(400).json({ error: 'Content is required' });
  const post = await Post.create({ content });
  res.status(201).json(post);
});

// PUT edit a post
app.put('/posts/:id', async (req, res) => {
  const post = await Post.findByIdAndUpdate(
    req.params.id,
    { content: req.body.content },
    { new: true }
  );
  if (!post) return res.status(404).json({ error: 'Post not found' });
  res.json(post);
});

// DELETE a post
app.delete('/posts/:id', async (req, res) => {
  const post = await Post.findByIdAndDelete(req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  res.json({ message: 'Post deleted' });
});

// GET comments for a post
app.get('/posts/:id/comments', async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  res.json(post.comments);
});

// POST add a comment to a post
app.post('/posts/:id/comments', async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Text is required' });
  post.comments.push({ text });
  await post.save();
  res.status(201).json(post.comments[post.comments.length - 1]);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));