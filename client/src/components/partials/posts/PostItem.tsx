"use client";

import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

const DELETE_POST = gql`
  mutation DeletePost($id: ID!) {
    deletePost(id: $id) {
      title
    }
  }
`;

export default function PostItem({ post, onEdit, isUser }: any) {
  const [deletePost, { loading }] = useMutation(DELETE_POST, {
    refetchQueries: ["GetPosts"],
    awaitRefetchQueries: true,
  });

  const postDelete = async (id: string) => {
    try {
      await deletePost({
        variables: { id },
      });
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="relative rounded-lg border border-gray-700 bg-gray-800 p-4 shadow-sm text-white">
      <div className="absolute top-2 right-2 flex space-x-2">
        <button
          onClick={() => onEdit(post)}
          className="p-1 rounded hover:bg-gray-700 transition"
          title="Edit Post"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15.4998 5.49994L18.3282 8.32837M3 20.9997L3.04745 20.6675C3.21536 19.4922 3.29932 18.9045 3.49029 18.3558C3.65975 17.8689 3.89124 17.4059 4.17906 16.9783C4.50341 16.4963 4.92319 16.0765 5.76274 15.237L17.4107 3.58896C18.1918 2.80791 19.4581 2.80791 20.2392 3.58896C21.0202 4.37001 21.0202 5.63634 20.2392 6.41739L8.37744 18.2791C7.61579 19.0408 7.23497 19.4216 6.8012 19.7244C6.41618 19.9932 6.00093 20.2159 5.56398 20.3879C5.07171 20.5817 4.54375 20.6882 3.48793 20.9012L3 20.9997Z" />
          </svg>
        </button>

        <button
          onClick={() => postDelete(post._id)}
          className="p-1 rounded hover:bg-gray-700 transition disabled:opacity-50"
          title="Delete Post"
          disabled={loading}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6.98996C8.81444 4.87965 15.1856 4.87965 21 6.98996" />
            <path d="M8.00977 5.71997C8.00977 4.6591 8.43119 3.64175 9.18134 2.8916C9.93148 2.14146 10.9489 1.71997 12.0098 1.71997C13.0706 1.71997 14.0881 2.14146 14.8382 2.8916C15.5883 3.64175 16.0098 4.6591 16.0098 5.71997" />
            <path d="M12 13V18" />
            <path d="M19 9.98999L18.33 17.99C18.2225 19.071 17.7225 20.0751 16.9246 20.8123C16.1266 21.5494 15.0861 21.9684 14 21.99H10C8.91389 21.9684 7.87336 21.5494 7.07541 20.8123C6.27745 20.0751 5.77745 19.071 5.67001 17.99L5 9.98999" />
          </svg>
        </button>
      </div>

      <h3 className="text-lg font-semibold text-white">{post.title}</h3>
      <p className="mt-1 text-gray-300">{post.content}</p>

      <span className="mt-2 block text-xs text-gray-400">
        {new Date(Number(post.createdAt)).toLocaleString()}
      </span>
    </div>
  );
}
