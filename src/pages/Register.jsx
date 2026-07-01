import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await registerUser({
        name,
        email,
        password,
      });

      navigate("/login");

    } catch (err) {
      setError(err.message || "Register failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>

        <h1>Create Account</h1>

        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}

        <input
          placeholder="Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button disabled={loading}>
          {loading ? "Creating..." : "Create Account"}
        </button>

        <span>
          Already have an account?{" "}
          <Link to="/login">Sign In</Link>
        </span>

      </form>
    </div>
  );
}

export default Register;