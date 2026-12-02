import { Navigate } from 'react-router-dom';

// only logged in users can open the admin pages
function ProtectedRoute(props) {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }
  return props.children;
}

export default ProtectedRoute;
