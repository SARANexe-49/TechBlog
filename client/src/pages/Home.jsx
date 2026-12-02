import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { fileUrl, setPageMeta } from '../utils';
import PostCard from '../components/PostCard';
import CategoryBar from '../components/CategoryBar';

function Home() {
  const [featured, setFeatured] = useState([]);
  const [latest, setLatest] = useState([]);
  const [popular, setPopular] = useState([]);
  const [categories, setCategories] = useState([]);
  const [topics, setTopics] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setPageMeta({
      title: 'TechBlog - Technology, Software and Innovation',
      description: 'Articles, tutorials and industry updates on software development, AI, cloud and cybersecurity.',
    });

    // one request for each section of the page
    api
      .get('/posts', { params: { featured: true, limit: 3 } })
      .then(function (res) {
        setFeatured(res.data.posts);
      })
      .catch(function (err) {
        console.log(err);
      });

    api
      .get('/posts', { params: { limit: 8 } })
      .then(function (res) {
        setLatest(res.data.posts);
        setLoaded(true);
      })
      .catch(function (err) {
        console.log(err);
      });

    api
      .get('/posts', { params: { sort: 'popular', limit: 6 } })
      .then(function (res) {
        setPopular(res.data.posts);
      })
      .catch(function (err) {
        console.log(err);
      });

    api
      .get('/categories')
      .then(function (res) {
        setCategories(res.data);
      })
      .catch(function (err) {
        console.log(err);
      });

    api
      .get('/tags/trending')
      .then(function (res) {
        setTopics(res.data);
      })
      .catch(function (err) {
        console.log(err);
      });
  }, []);

  // first featured article is the big one, the others are small cards
  const mainPost = featured[0];
  const sidePosts = featured.slice(1);

  return (
    <div className="container">
      {/* featured articles */}
      {mainPost && (
        <section className="hero">
          <Link to={'/blog/' + mainPost.slug} className="hero-main">
            {mainPost.featuredImage && <img src={fileUrl(mainPost.featuredImage)} alt={mainPost.title} />}
            <div className="hero-text">
              <span className="badge">Featured</span>
              <h2>{mainPost.title}</h2>
              <p>{mainPost.excerpt}</p>
            </div>
          </Link>

          <div className="hero-side">
            {sidePosts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* category navigation */}
      <CategoryBar categories={categories} />

      {/* trending topics (tags) */}
      {topics.length > 0 && (
        <section className="topics">
          <h2 className="section-title">Trending Topics</h2>
          <div className="pill-row">
            {topics.map((topic) => (
              <Link key={topic._id} to={'/blog?tag=' + topic.slug} className="pill">
                #{topic.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="home-layout">
        {/* latest articles */}
        <section>
          <h2 className="section-title">Latest Articles</h2>

          {loaded && latest.length === 0 && <p className="empty">No articles published yet.</p>}

          <div className="grid grid-2">
            {latest.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>

          <Link to="/blog" className="btn view-all">
            View all articles
          </Link>
        </section>

        {/* trending articles */}
        <aside className="sidebar">
          <h2 className="section-title">Trending Now</h2>
          <ol className="popular-list">
            {popular.map((post) => (
              <li key={post._id}>
                <Link to={'/blog/' + post.slug}>{post.title}</Link>
                <span>{post.views} views</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
}

export default Home;
