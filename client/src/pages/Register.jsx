import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();
  const { register } = useAuth();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await register(username, email, password);
      navigate("/");
    } catch (e) {
      setErr(e?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="container" style={{ maxWidth: 520 }}>
      <div className="card">
        <h2>Create account</h2>
        <form onSubmit={onSubmit}>
          <label> Username </label>
          <input value={username} onChange={(e) => setUsername(e.target.value)} />
          <label> Email </label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
          <label> Password </label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {err && <div className="muted" style={{ color: "#e35e6b" }}>{err}</div>}
          <div style={{ marginTop: 12 }}>
            <button className="btn">Create</button>
            <Link to="/login" className="btn secondary" style={{ marginLeft: 8 }}>Back to login</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
