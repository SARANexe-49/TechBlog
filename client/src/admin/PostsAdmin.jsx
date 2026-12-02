import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { formatDate } from '../utils';

function PostsAdmin() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');

  // gets the posts from the server (uses the current status and search text)
  function loadPosts() {
    api
      .get('/posts/admin/all', { params: { status: status, search: search } })
      .then(function (res) {
        setPosts(res.data);
      })
      .catch(function (err) {
        console.log(err);
      });
  }

  // load again whenever the status dropdown changes
  useEffect(() => {
    loadPosts();
  }, [status]);

  function handleSearch(e) {
    e.preventDefault();
    loadPosts();
  }

  function handleDelete(id) {
    const sure = window.confirm('Delete this post permanently?');
    if (!sure) {
      return;
    }

    api
      .delete('/posts/' + id)
      .then(function () {
        loadPosts();
      })
      .catch(function (err) {
        let message = 'Delete failed';
        if (err.response && err.response.data) {
          message = err.response.data.message;
        }
        alert(message);
      });
  }

  // date to show in the table
  function getDate(post) {
    if (post.status === 'scheduled') {
      return formatDate(post.scheduledAt);
    }
    return formatDate(post.publishedAt || post.createdAt);
  }

  return (
    <div>
      <div className="admin-head">
        <h1>Posts</h1>
        <Link to="/admin/posts/new" className="btn">
          + New Post
        </Link>
      </div>

      <div className="filters">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search by title"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn">
            Search
          </button>
        </form>

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="scheduled">Scheduled</option>
        </select>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post._id}>
              <td>
                {post.title} {post.isFeatured && <span className="star">★</span>}
              </td>
              <td>{post.category ? post.category.name : '-'}</td>
              <td>
                <span className={'status ' + post.status}>{post.status}</span>
              </td>
              <td>{getDate(post)}</td>
              <td className="actions">
                <Link to={'/admin/posts/' + post._id}>Edit</Link>
                {post.status === 'published' && (
                  <Link to={'/blog/' + post.slug} target="_blank">
                    View
                  </Link>
                )}
                <button onClick={() => handleDelete(post._id)}>Delete</button>
              </td>
            </tr>
          ))}

          {posts.length === 0 && (
            <tr>
              <td colSpan="5" className="empty">
                No posts found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default PostsAdmin;
