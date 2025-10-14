import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
    const res=  await axios.post("http://localhost:5000/api/auth/logout", {}, { withCredentials: true });
       // redirect to login after logout
      if(res.data.msg==='Logged out successfully')
        {
navigate("/login");
        }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to Home Page 🎉</h1>
      <p>You’re logged in!</p>
      <button
        onClick={handleLogout}
        style={{
          backgroundColor: "#ff4d4f",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "8px",
          cursor: "pointer",
          marginTop: "20px",
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default Home;
