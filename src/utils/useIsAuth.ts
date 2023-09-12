import { useEffect } from "react";
import { verifyJWTValidity } from "./verifyJwt";

export default function useIsAuth() {
  useEffect(() => {
    const redirectURL = "/auth/login?next=" + window.location.pathname;

    let token = localStorage.getItem("accessToken");

    if (!token) {
      window.location.href = redirectURL;
    } else {
      const isTokenExpired = verifyJWTValidity(token);

      if (isTokenExpired) {
        window.location.href = redirectURL;
      }
    }
  }, []);
}
