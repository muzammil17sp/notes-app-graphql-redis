import Post from "../model/Post.js";

export const createPost = async (req, title, content, user) => {
  try {
    const post = new Post({
      userId: user.id,
      title,
      content,
    });
    const createdPost = await post.save();
    return createdPost;
  } catch (error) {
    throw new Error(error);
  }
};

export const deletePost = async (id) => {
  try {
    const post = await Post.findByIdAndDelete(id);
    return post;
  } catch (error) {
    throw new Error(error);
  }
};

export const editPost = async (id, title, content) => {
  try {
    const post = await Post.findByIdAndUpdate(
      id,
      { title, content },
      { new: true }
    );
    return post;
  } catch (error) {
    throw new Error(error);
  }
};
