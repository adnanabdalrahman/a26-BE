import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Header = () => {
  const navigate = useNavigate();
  const styleHeader = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "purple",
  };

  const styleUl = {
    display: "flex",
    listStyle: "none",
    gap: "20px",
    margin: 0,
  };

  const styleAuth = {
    display: "flex",
    gap: "15px",
  };
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header style={styleHeader} className="nav-links ">
      <div className="logo">Compyny Website</div>
      <nav>
        <ul style={styleUl}>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/posts">Posts</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>
      </nav>

      <div style={styleAuth}>
        {!user ? (
          <div style={styleAuth}>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </div>
        ) : (
          <div style={styleAuth}>
            {user?.role === "ADMIN" && <NavLink to="/admin">Admin</NavLink>}
            <button
              className="nav-link btn btn-link text-white border-0 bg-transparent"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
