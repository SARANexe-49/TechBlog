import { Routes, Route, Outlet } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import BlogList from './pages/BlogList';
import BlogDetail from './pages/BlogDetail';

import Login from './admin/Login';
import AdminLayout from './admin/AdminLayout';
import PostsAdmin from './admin/PostsAdmin';
import PostForm from './admin/PostForm';
import ManageList from './admin/ManageList';

// Public website layout
function PublicLayout() {
  return (
    <div>
      <Header />

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <Routes>

      {/* Public Website */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/blog" element={<BlogList />} />

        <Route path="/blog/:slug" element={<BlogDetail />} />

        <Route
          path="*"
          element={<p className="empty">Page not found</p>}
        />
      </Route>

      {/* Admin Login */}
      <Route path="/admin/login" element={<Login />} />

      {/* Protected Admin Panel */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<PostsAdmin />} />

        <Route path="posts/new" element={<PostForm />} />

        <Route path="posts/:id" element={<PostForm />} />

        <Route
          path="categories"
          element={
            <ManageList
              key="categories"
              title="Categories"
              endpoint="categories"
            />
          }
        />

        <Route
          path="tags"
          element={
            <ManageList
              key="tags"
              title="Tags"
              endpoint="tags"
            />
          }
        />

        <Route
          path="authors"
          element={
            <ManageList
              key="authors"
              title="Authors"
              endpoint="authors"
              hasBio={true}
            />
          }
        />
      </Route>

    </Routes>
  );
}

export default App;