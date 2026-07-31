import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const Sidebar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };
  return (
    <aside className="sidebar">
      <h2>{user?.first_name + " " + user?.last_name}</h2>
      <nav>
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/admin" end>
          Dashbard
        </NavLink>
        <NavLink to="posts" end>
          Posts
        </NavLink>
        <NavLink to="/admin/posts/new">Create Post</NavLink>
        <button
          className="nav-link btn btn-link text-white border-0 bg-transparent"
          onClick={handleLogout}
        >
          Logout
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;
