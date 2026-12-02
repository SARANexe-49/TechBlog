import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import SearchBar from './SearchBar';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          Tech<span>Blog</span>
        </Link>

        <button className="menu-btn" onClick={toggleMenu}>
          ☰
        </button>

        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/blog" onClick={closeMenu}>
            All Articles
          </NavLink>
          <SearchBar onDone={closeMenu} />
        </nav>
      </div>
    </header>
  );
}

export default Header;
