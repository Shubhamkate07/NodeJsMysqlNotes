// src/components/PublicRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const PublicRoute = () => {
  const [isAuth, setIsAuth] = useState(null);

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/verifyToken", { withCredentials: true });
        if (res.data.valid) setIsAuth(true);   // user logged in
        else setIsAuth(false);                 // user not logged in
      } catch {
        setIsAuth(false);
      }
    };
    verifyUser();
  }, []);

  if (isAuth === null) return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading...</p>;

  // If user is logged in, redirect to /home
  return isAuth ? <Navigate to="/home" replace /> : <Outlet />;
};

export default PublicRoute;
