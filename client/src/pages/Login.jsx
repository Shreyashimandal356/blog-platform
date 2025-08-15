import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await login(emailOrUsername, password);
      navigate("/");
    } catch (e) {
      setErr(e?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="container" style={{ maxWidth: 520 }}>
      <div className="card">
        <h2>Login</h2>
        <form onSubmit={onSubmit}>
          <label> Email or Username </label>
          <input value={emailOrUsername} onChange={(e) => setEmailOrUsername(e.target.value)} />
          <label> Password </label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {err && <div className="muted" style={{ color: "#e35e6b" }}>{err}</div>}
          <div style={{ marginTop: 12 }}>
            <button className="btn">Login</button>
            <Link to="/register" className="btn secondary" style={{ marginLeft: 8 }}>Create account</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
