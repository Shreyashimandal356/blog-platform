import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <div className="navbar">
      <div className="inner container">
        <Link to="/" className="muted" style={{ fontWeight: 700 }}>Blog Platform</Link>
        <div className="navlinks">
          <NavLink to="/" className="muted">Home</NavLink>
          {user ? (
            <>
              <NavLink to="/new" className="btn">New Post</NavLink>
              <button className="btn secondary" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="btn secondary">Login</NavLink>
              <NavLink to="/register" className="btn">Sign up</NavLink>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
