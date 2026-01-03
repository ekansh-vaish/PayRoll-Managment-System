import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
const User =  JSON.parse(localStorage.getItem("UserAuth"));
  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    const res = await axios.post(
      "http://localhost:8080/auth/login",
      user,
      { withCredentials: true }
    );

    localStorage.setItem("UserAuth", JSON.stringify(res.data.payload));
    localStorage.setItem("token", JSON.stringify(res.data.token));
     
    {User?.role === "admin" ?   navigate("/admin-dashboard") :   navigate("/employee-dashboard")}
  
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div
        className="card shadow-lg border-0"
        style={{ width: "400px", borderRadius: "12px" }}
      >
        <div className="card-body p-4">
          <h3 className="text-center text-primary fw-bold mb-4">
            Welcome Back 👋
          </h3>

          <div className="mb-3">
            <label className="form-label small">Email</label>
            <input
              className="form-control"
              placeholder="Enter email"
              name="email"
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label small">Password</label>
            <input
              className="form-control"
              type="password"
              name="password"
              placeholder="Enter password"
              onChange={handleChange}
            />
          </div>

          <div className="text-center mt-4">
            <button
              className="btn btn-primary px-5"
              style={{ borderRadius: "20px" }}
              onClick={handleLogin}
            >
              Login
            </button>
          </div>

          <p className="text-center mt-4 mb-0 small">
            Don&apos;t have an account?{" "}
            <span
              className="text-primary fw-semibold"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/register")}
            >
              Register
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
