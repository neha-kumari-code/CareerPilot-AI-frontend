import "../auth.form.scss";
import { useNavigate, Link } from "react-router";
export const Register = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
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
              placeholder="Enter your full name"
              required
            />
          </div>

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
              placeholder="Create a password"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm your password"
              required
            />
          </div>

          <button type="submit" className="button primary-button">
            Create Account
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
