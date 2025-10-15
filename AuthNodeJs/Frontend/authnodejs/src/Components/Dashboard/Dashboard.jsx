import { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        // ✅ Call only the protected backend route
        const res = await axios.get("http://localhost:5000/api/admin/dashboard", {
          withCredentials: true, // include the cookie (JWT)
        });
        setData(res.data.msg);
      } catch (err) {
        // ✅ Handle authorization errors
        if (err.response?.status === 403) {
          setError("Unauthorized - Admins only! Access denied: insufficient permissions");
        } else if (err.response?.status === 401) {
          setError("Not logged in");
        } else {
          setError("Something went wrong");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;

  return (
    <div>
      <h2>{data}</h2>
      <p>Welcome to the dashboard page</p>
    </div>
  );
};

export default Dashboard;
