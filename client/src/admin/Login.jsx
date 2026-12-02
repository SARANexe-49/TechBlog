import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    api
      .post('/auth/login', form)
      .then(function (res) {
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        navigate('/admin');
      })
      .catch(function (err) {
        let message = 'Login failed. Please try again.';
        if (err.response && err.response.data && err.response.data.message) {
          message = err.response.data.message;
        }
        setError(message);
        setLoading(false);
      });
  }

  return (
    <div className="auth-page">
      {/* left side: company details */}
      <div className="auth-left">
        <Link to="/" className="logo">
          Tech<span>Blog</span>
        </Link>

        <div>
          <h1>Content Management Portal</h1>
          <div className="gold-line"></div>
          <p>
            Create, schedule and publish articles securely. Manage categories, tags and authors from one
            place.
          </p>

          <ul>
            <li>Draft, schedule and publish articles</li>
            <li>SEO title, description and URL for every post</li>
            <li>Image upload and media handling</li>
            <li>Role based access for the team</li>
          </ul>
        </div>

        <small>© {new Date().getFullYear()} TechBlog. Authorised users only.</small>
      </div>

      {/* right side: login form */}
      <div className="auth-right">
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Sign in</h2>
          <p className="auth-sub">Please enter your admin account details.</p>

          {error && <p className="error">{error}</p>}

          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="name@company.com"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="password">Password</label>
          <div className="password-box">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>

          <Link to="/" className="back-link">
            ← Back to website
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Login;
