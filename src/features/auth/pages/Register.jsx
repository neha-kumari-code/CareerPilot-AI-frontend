import "../auth.form.scss";
import { useNavigate, Link } from "react-router";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
export const Register = () => {
  const navigate = useNavigate();
  const { loading, handleRegister } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await handleRegister({
      name,
      email,
      password,
    });

    if (success) {
      console.log("Registered successfully!");
    }
    navigate("/");
  };
  return (
    <main className="auth-page">
      <div className="form-container">
        <div className="form-header">
          <h1>Create Account</h1>
          <p>Register to get started with CareerPilot-AI.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              disabled={loading}
              placeholder="Enter your full name"
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              disabled={loading}
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Create a password"
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          {/* <div className="input-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm your password"
            />
          </div> */}

          <button type="submit" className="button primary-button">
            {loading ? (
              <>
                <span className="spinner"></span>
                Signing in...
              </>
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        <div className="form-footer">
          <p>
            Already have an account?
            <Link to={"/login"}> Login</Link>
          </p>
        </div>
      </div>
    </main>
  );
};
