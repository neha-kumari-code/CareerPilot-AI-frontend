import "../auth.form.scss";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { useState } from "react";
export const Login = () => {
  const { loading, handleLogin } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <main className="auth-page">
      <div className="form-container">
        <div className="form-header">
          <h1>Welcome Back!</h1>
          <p>Login to continue to your account.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="form-options">
            <a href="/forgot-password">Forgot password?</a>
          </div>

          <button type="submit" className="button primary-button">
            Login
          </button>
        </form>

        <div className="form-footer">
          <p>
            Don't have an account?
            <Link to={"/register"}> Sign up</Link>
          </p>
        </div>
      </div>
    </main>
  );
};
