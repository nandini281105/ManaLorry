import "./Login.css";
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaUser, FaLock, FaTruck } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

function Login() {
  const navigate = useNavigate();
  const { login, user } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (user.role === "admin") {
        navigate("/admin");
      } else if (user.role === "driver") {
        navigate("/driver");
      } else {
        navigate("/cleaner");
      }
    }
  }, [user, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        username,
        password,
      });

      console.log(res.data);

      const user = res.data.user;
      console.log("Logged in user:", user);

      login(user);

      if (user.role === "admin") {
        navigate("/admin");
      } else if (user.role === "driver") {
        navigate("/driver");
      } else {
        navigate("/cleaner");
      }

    } catch (err) {
      alert("Invalid Username or Password");
    }
  };

  return (
    <div className="login-page">

      <div className="login-left">

        <div className="brand">

          <FaTruck className="truck-icon" />

          <h1>MANA LORRY</h1>

          <p>
            Fleet & Logistics Management System
          </p>

        </div>

      </div>

      <div className="login-right">

        <div className="login-card">

          <h2>Welcome Back 👋</h2>

          <p>Login to continue</p>

          <form onSubmit={handleLogin}>

            <div className="input-box">

              <FaUser />

              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) =>
                  setUsername(e.target.value)
                }
              />

            </div>

            <div className="input-box">

              <FaLock />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
              />

            </div>

            <button type="submit">
              Login
            </button>

          </form>

          <div className="forgot">

            <Link to="/forgot-password">
              Forgot Password?
            </Link>

            <p className="mt-3 text-center">
               Don't have an account?
            <Link to="/register"> Register</Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;