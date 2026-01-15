"use client";

import { gql, ApolloClient } from "@apollo/client"; // remove useApolloClient
import { useQuery } from "@apollo/client/react";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

const GET_USER = gql`
  query GetUser {
    me {
      id
      name
      email
    }
  }
`;

const AUTH_ROUTES = ["/login", "/signup"];

export default function AuthWrapper({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const { data, loading, error, refetch } = useQuery(GET_USER, {
    fetchPolicy: "network-only",
  });
console.log("data?.me;", data)
  const isAuthRoute = AUTH_ROUTES.includes(pathname);
  const isLoggedIn = !!data?.me && !error;

  // handle redirects
  useEffect(() => {
    if (loading) return;

    if (!isLoggedIn && !isAuthRoute) {
      router.replace("/login");
    }

    if (isLoggedIn && isAuthRoute) {
      router.replace("/");
    }
  }, [loading, isLoggedIn, isAuthRoute, router]);

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-black">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600" />
      </div>
    );
  }

  if ((!isLoggedIn && !isAuthRoute) || (isLoggedIn && isAuthRoute)) {
    return null;
  }

  return <>{children}</>;
}
