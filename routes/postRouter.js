import express from 'express';
import { getPosts, addPost, deletePost, updatePost } from '../controllers/postController.js';

const router = express.Router();

router.get('/getPosts', getPosts);
router.post('/addPosts', addPost);
router.delete('/delPosts/:id', deletePost);
router.patch('/post/:id', updatePost);

export default router;
