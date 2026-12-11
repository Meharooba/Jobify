
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="main-navbar">
      <h2 className="navbar-logo">
        Jobify<span>.</span>
      </h2>

      <ul className="navbar-links">
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/jobs">Jobs</NavLink></li>

        {user && (
          <>
            <li><NavLink to="/saved-jobs">Saved Jobs</NavLink></li>
            <li><NavLink to="/my-applications">My Applications</NavLink></li>
            <li><NavLink to="/dashboard">Dashboard</NavLink></li>
            <li><NavLink to="/profile">Profile</NavLink></li>
          </>
        )}

        {!user ? (
          <>
            <li><NavLink to="/login">Login</NavLink></li>
            <li>
              <NavLink className="register-link" to="/register">
                Register
              </NavLink>
            </li>
          </>
        ) : (
          <li>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
