import { createPostService, getPostsService, deletePostService, updatePostService } from "../services/postService.js";

export const addPost = async (req, res) => {
  const { title, content } = req.body;
  const newPost = await createPostService({ title, content });

  if (!newPost) {
    return res.status(500).json({ error: "Failed to create post" });
  }

  res.status(201).json(newPost);
};

export const getPosts = async (req, res) => {
  const posts = await getPostsService();
  res.json(posts);
};

export const deletePost = async (req, res) => {
  const { id } = req.params;
  const deletedPost = await deletePostService(id);

  if (!deletedPost) return res.status(404).json({ error: "Post not found" });

  res.json({ message: "Post deleted", deletedPost });
};

export const updatePost = async (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const updatedPost = await updatePostService(id, updates);

  if (!updatedPost) return res.status(404).json({ error: "Post not found" });

  res.json(updatedPost);
};
