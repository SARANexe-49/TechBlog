import { Link } from 'react-router-dom';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3 className="logo">
            Tech<span>Blog</span>
          </h3>
          <p>Insights, tutorials and updates on software, AI, cloud and cybersecurity.</p>
          <p>Chennai, Tamil Nadu, India</p>
          <p>hello@techblog.com</p>
        </div>

        <div>
          <h4>Useful Links</h4>
          <Link to="/">Home</Link>
          <Link to="/blog">All Articles</Link>
          <Link to="/blog?category=cybersecurity">Cybersecurity</Link>
          <Link to="/blog?category=cloud-computing">Cloud Computing</Link>
        </div>

        <div>
          <h4>Follow Us</h4>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            Twitter / X
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            Facebook
          </a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer">
            YouTube
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          © {year} TechBlog. All rights reserved. · <Link to="/admin">Admin</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
