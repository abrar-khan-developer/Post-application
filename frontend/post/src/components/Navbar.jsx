import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation(); // Yeh batayega ke user kis page par hai

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h3>PostApp</h3>
      </div>
      <div className="nav-links">
        <Link 
          to="/" 
          className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
        >
          All Posts
        </Link>
        <Link 
          to="/create" 
          className={`nav-link ${location.pathname === '/create' ? 'active' : ''}`}
        >
          Create Post
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;