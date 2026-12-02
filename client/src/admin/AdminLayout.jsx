import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';

function AdminLayout() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/admin/login');
  }

  return (
    <div className="admin">
      <aside className="admin-sidebar">
        <h2>Blog Admin</h2>
        <p className="admin-user">
          {user.name} ({user.role})
        </p>

        <NavLink to="/admin" end>
          Posts
        </NavLink>
        <NavLink to="/admin/categories">Categories</NavLink>
        <NavLink to="/admin/tags">Tags</NavLink>
        <NavLink to="/admin/authors">Authors</NavLink>
        <Link to="/" target="_blank">
          View Website
        </Link>

        <button onClick={handleLogout}>Logout</button>
      </aside>

      <section className="admin-main">
        <Outlet />
      </section>
    </div>
  );
}

export default AdminLayout;
