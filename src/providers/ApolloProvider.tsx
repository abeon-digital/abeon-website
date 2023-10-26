"use client";

import { verifyJWTValidity } from "@/utils/verifyJwt";
import { ApolloLink, HttpLink } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import {
  ApolloNextAppProvider,
  NextSSRApolloClient,
  NextSSRInMemoryCache,
  SSRMultipartLink,
} from "@apollo/experimental-nextjs-app-support/ssr";

// Array of route prefixes that do not require authentication
const unauthenticatedRoutePrefixes = ["/checkout", "/auth", "/"];

// Function to check if the current route does not require authentication
function shouldSkipAuthCheck(route: string) {
  return unauthenticatedRoutePrefixes.some((prefix) =>
    route.startsWith(prefix)
  );
}

export async function getNewToken() {
  const redirectURL = "/auth/login?next=" + window.location.pathname;
  try {
    const response = await fetch(process.env.NEXT_PUBLIC_API_URL!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        query: `#graphql
            mutation Refresh {
              refresh {
                token
              }
            }
          `,
      }),
    });

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const { data } = await response.json();

    if (!data) {
      window.location.href = redirectURL;
    }

    const token = data.refresh.token;

    return token;
  } catch (err) {
    window.location.href = redirectURL;
  }
}

export function makeClient() {
  const httpLink = new HttpLink({
    uri: process.env.NEXT_PUBLIC_API_URL,
    credentials: "include",
  });

  if (typeof window === "undefined") {
    return new NextSSRApolloClient({
      cache: new NextSSRInMemoryCache(),
      link:
        typeof window === "undefined"
          ? ApolloLink.from([
              new SSRMultipartLink({
                stripDefer: true,
              }),
              httpLink,
            ])
          : ApolloLink.from([httpLink]),
    });
  }

  const authLink = setContext(async (_, { headers }) => {
    if (shouldSkipAuthCheck(window.location.pathname)) return;

    // get the authentication token from local storage if it exists
    let token = localStorage.getItem("accessToken");

    if (!token) {
      token = (await getNewToken()) as string;
    } else {
      const isTokenExpired = verifyJWTValidity(token);

      if (isTokenExpired) {
        token = (await getNewToken()) as string;
      }
    }

    if (token || !token.includes("undefined")) {
      localStorage.setItem("accessToken", token);
    }
    // return the headers to the context so httpLink can read them
    return {
      headers: {
        ...headers,
        authorization: token ? `Bearer ${token}` : "Bearer ",
      },
    };
  });

  return new NextSSRApolloClient({
    cache: new NextSSRInMemoryCache(),
    link:
      typeof window === "undefined"
        ? ApolloLink.from([
            new SSRMultipartLink({
              stripDefer: true,
            }),
            authLink.concat(httpLink),
          ])
        : ApolloLink.from([authLink.concat(httpLink)]),
  });
}

export function ApolloWrapper({ children }: React.PropsWithChildren) {
  return (
    <ApolloNextAppProvider makeClient={makeClient}>
      {children}
    </ApolloNextAppProvider>
  );
}
