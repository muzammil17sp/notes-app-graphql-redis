"use client";
import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const GET_USER = gql`
  query GetUser {
    me {
      name
      email
      _id
    }
  }
`;

const LOGOUT = gql`
  mutation LogoutUser {
    logout
  }
`;

export default function Header() {
  const { data } = useQuery(GET_USER);
  const router = useRouter();
  const [logout, { loading }] = useMutation(LOGOUT, {
    refetchQueries: ["GetUser"],
  });
  return (
    <header className="w-full border-b border-gray-700 bg-gray-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold text-white">
          Post App
        </Link>

        {/* Navigation */}
        <nav className="hidden gap-6 md:flex">
          <Link href="/" className="text-gray-300 hover:text-white">
            Home
          </Link>
          <Link href="/about" className="text-gray-300 hover:text-white">
            About
          </Link>
          <Link href="/contact" className="text-gray-300 hover:text-white">
            Contact
          </Link>
        </nav>

        {data?.me ? (
          <div className="flex gap-3">
            <button
              onClick={async () => {
                try {
                  await logout();
                  setTimeout(() => {
                    router.push("/login");
                  }, 1000);
                } catch (err) {
                  console.error(err);
                }
              }}
              className="rounded-md bg-gray-800 px-4 py-2 text-sm text-white hover:bg-gray-700 transition"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex gap-3">
            <Link
              href="/login"
              className="rounded-md border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="rounded-md bg-gray-800 px-4 py-2 text-sm text-white hover:bg-gray-700 transition"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
