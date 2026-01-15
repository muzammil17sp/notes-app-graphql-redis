import { useMutation } from "@apollo/client/react";
import { gql } from "@apollo/client";

const CREATE_POST = gql`
  mutation CreatePost($title: String!, $content: String!) {
    createPost(title: $title, content: $content) {
      title
      content
      createdAt
    }
  }
`;
const EDIT_POST = gql`
  mutation EditPost($title: String!, $content: String!, $id: ID) {
    editPost(title: $title, content: $content, id: $id) {
      title
      content
      createdAt
    }
  }
`;

export default function PostForm({
  title,
  setTitle,
  content,
  setContent,
  isEdit,
  setIsEdit,
  postId,
  setPostId,
}) {
  const [createPost, { loading }] = useMutation(CREATE_POST, {
    refetchQueries: ["GetPosts"],
    awaitRefetchQueries: true,
  });
  const [editPost, { loading: editLoading }] = useMutation(EDIT_POST, {
    refetchQueries: ["GetPosts"],
    awaitRefetchQueries: true,
  });
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !content) return;
    if (isEdit) {
      await editPost({
        variables: { id: postId, title, content },
      });
      setIsEdit(false);
      setPostId("");
    } else {
      await createPost({
        variables: { title, content },
      });
    }

    setTitle("");
    setContent("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-gray-700 bg-gray-800 p-6 shadow-sm text-white"
    >
      <h2 className="mb-4 text-lg font-semibold text-white">Create Post</h2>

      <input
        type="text"
        placeholder="Post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="mb-3 w-full rounded-md border border-gray-600 bg-gray-900 px-3 py-2 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <textarea
        placeholder="Post content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={4}
        className="mb-4 w-full rounded-md border border-gray-600 bg-gray-900 px-3 py-2 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        type="submit"
        className="w-full rounded-md bg-blue-600 py-2 text-white hover:bg-blue-700 disabled:opacity-50 transition"
      >
        {loading || editLoading
          ? "Creating..."
          : isEdit
          ? "Edit Post"
          : "Create Post"}
      </button>
    </form>
  );
}
