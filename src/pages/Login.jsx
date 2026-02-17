import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // temporary login logic
    console.log("Login:", form);

    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="mb-4 text-center">Login</h2>

        <form onSubmit={handleLogin}>
          <input
            name="email"
            className="form-control mb-3"
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            className="form-control mb-3"
            placeholder="Password"
            onChange={handleChange}
          />

          <button className="btn btn-dark w-100">Login</button>
        </form>

        <p className="text-center mt-3">
          Don’t have an account?{" "}
          <span
            className="login-link"
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
