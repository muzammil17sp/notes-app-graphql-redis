import Post from "../model/Post.js";
import { createPost, deletePost, editPost } from "../services/post.service.js";

export const postResolver = {
  Query: {
    getPosts: async (_, __, { user }) => {
      const posts = await Post.find({userId: user.id}).populate("userId", "name _id");
      return posts;
    },
  },
  Mutation: {
    createPost: async (_, { title, content }, { req, user }) => {
      const post = await createPost(req, title, content, user);
      return post;
    },

    deletePost: async (_, { id }) => {
      const post = await deletePost(id);
      return post;
    },

    editPost: async (_, { title, content, id }) => {
      const post = await editPost(id, title, content);
      return post;
    },
  },
};
