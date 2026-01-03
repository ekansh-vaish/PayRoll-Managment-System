import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  function ChangeInp(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  const navigate = useNavigate();

  const handleRegister = async () => {
    if (user.password !== user.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const res = await axios.post("http://localhost:8080/auth/register", user,
      {
      withCredentials: true  
      }
    );
    console.log(res);

    alert("Registration successful!");
    navigate("/login");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="w-50 border rounded shadow p-4 bg-white">
        <h1 className="text-center mb-4 text-danger">Register</h1>

        <input
          className="form-control mb-3"
          placeholder="Full Name"
          name="name"
          onChange={ChangeInp}
        />

        <input
          className="form-control mb-3"
          placeholder="Email"
          name="email"
          onChange={ChangeInp}
        />

        <input
          className="form-control mb-3"
          type="password"
          name="password"
          placeholder="Password"
          onChange={ChangeInp}
        />

       
        <button
          className="btn btn-danger w-100 mt-3"
          onClick={handleRegister}
        >
          Register
        </button>

        <p className="text-center mt-3">
          Already have an account?{" "}
          <span
            className="text-primary"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
