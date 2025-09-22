import Post from "../models/postModel.js";
export const createPostService = async (postDetails) => {
  try {
    const newPost = new Post(postDetails); 
    await newPost.save(); 
    return newPost;
  } catch (error) {
    console.error("PostService error:", error.message);
    return false; 
  }
};

export const getPostsService = async () => {
  try {
    const posts = await Post.find();
    return posts;
  } catch (error) {
    console.error("PostService error:", error.message);
    return [];
  }
};

export const deletePostService = async (id) => {
  try {
    const deletedPost = await Post.findByIdAndDelete(id);
    return deletedPost;
  } catch (error) {
    console.error("PostService error:", error.message);
    return null;
  }
};

export const updatePostService = async (id, updates) => {
  try {
    const updatedPost = await Post.findByIdAndUpdate(id, updates, { new: true });
    return updatedPost;
  } catch (error) {
    console.error("PostService error:", error.message);
    return null;
  }
};
