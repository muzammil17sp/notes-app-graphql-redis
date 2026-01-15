"use client";

import { gql } from "@apollo/client";
import PostItem from "./PostItem";
import { useQuery } from "@apollo/client/react";

const GET_POSTS = gql`
  query GetPosts {
    getPosts {
      title
      _id
      content
      createdAt
      userId {
        _id
        name
      }
    }
  }
`;

export default function PostList({
  setTitle,
  setContent,
  setIsEdit,
  setPostId,
}) {
  const { data, loading, error } = useQuery(GET_POSTS);
  return (
    <div className="space-y-4 text-white">
      {loading ? (
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600" />
      ) : (
        data?.getPosts.map((post: any) => (
          <PostItem
            onEdit={() => {
              setTitle(post.title);
              setPostId(post?._id);
              setIsEdit(true);
              setContent(post.content);
            }}
            key={post._id || post.id}
            post={post}
          />
        ))
      )}
    </div>
  );
}
