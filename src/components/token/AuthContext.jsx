import axios from "axios";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthContext({ children }) {
  return children ? <>{children}</> : <Navigate to="/notFound" />;
}

export async function Logout(navigate, user) {
  const api = import.meta.env.VITE_API_LOCAL_BACKEND_LOG;
  if (user) {
    axios
      .post(
        `${api}api/logout`,
        {},
        {
          headers: {
            Authorization: `Bearer ${user.accessToken}`,
          },
        }
      )
      .then(() => {})
      .catch((e) => {
        console.error(e);
      });
    localStorage.removeItem("currentUser");
    navigate("/");
  } else {
    navigate("/");
  }
}
