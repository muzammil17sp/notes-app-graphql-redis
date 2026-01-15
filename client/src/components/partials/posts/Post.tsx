"use client";
import { useState } from "react";
import PostForm from "./PostForm";
import PostList from "./PostList";

export default function PostsPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [postId, setPostId] = useState("");

  return (
    <div className="mx-auto max-w-5xl px-6 py-10 text-white">
      <h1 className="mb-8 text-2xl font-bold text-white">Posts</h1>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <PostForm
              postId={postId}
              setPostId={setPostId}
              title={title}
              setTitle={setTitle}
              isEdit={isEdit}
              setIsEdit={setIsEdit}
              content={content}
              setContent={setContent}
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <PostList
              title={title}
              setTitle={setTitle}
              setPostId={setPostId}
              setIsEdit={setIsEdit}
              content={content}
              setContent={setContent}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
