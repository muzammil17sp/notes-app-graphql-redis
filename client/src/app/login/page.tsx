"use client";

import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      email
    }
  }
`;

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [login, { error, loading, data }] = useMutation(LOGIN, {
    refetchQueries: ["GetUser"], 
    awaitRefetchQueries: true,
  });
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await login({
        variables: { email, password },
      });
      if (data) {
        router.push("/");
      }
    } catch (err) {
      console.error("GraphQL Mutation Error:", err);
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4 text-white">
  <div className="w-full max-w-md bg-gray-800 p-6 rounded-lg shadow-lg">
    <h1 className="text-2xl font-semibold text-center mb-6">Login</h1>

    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1 text-gray-300">Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full border border-gray-700 bg-gray-900 rounded px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1 text-gray-300">Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full border border-gray-700 bg-gray-900 rounded px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring focus:ring-blue-500"
        />
      </div>

      {error?.message && (
        <p className="text-sm text-red-500 my-2">{error.message}</p>
      )}

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
      >
        {loading ? "Loading..." : "Login"}
      </button>
    </form>

    <p className="text-sm text-center mt-4 text-gray-400">
      Don’t have an account?{" "}
      <a href="/signup" className="text-blue-500 hover:underline">
        Sign up
      </a>
    </p>
  </div>
</div>

  );
}
