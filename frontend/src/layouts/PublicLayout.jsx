
import { useState, useEffect } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { getSessionUser } from '../utils/api';

function PublicLayout() {
  const [user, setUser] = useState(getSessionUser);

  useEffect(() => {
    function updateAuth() {
      setUser(getSessionUser());
    }

    // Listen for login and logout events
    window.addEventListener('auth-changed', updateAuth);

    // Listen for changes made in another browser tab
    window.addEventListener('storage', updateAuth);

    return () => {
      window.removeEventListener('auth-changed', updateAuth);
      window.removeEventListener('storage', updateAuth);
    };
  }, []);

  return (
    <div className="home">
      <header className="navbar">
        <Link to="/" className="logo">
          SamadhanSetu
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="nav-links">
          {user ? (
            <Link to="/citizen-dashboard">
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup" className="btn btn-primary">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer" id="contact">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>SamadhanSetu</h2>
            <p>
              Connecting communities, ideas and solutions
              for a better tomorrow.
            </p>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <Link to="/">Home</Link>
            <Link to="/how-it-works">How It Works</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-links">
            <h3>Our Community</h3>
            <a href="/#stakeholders">Citizens</a>
            <a href="/#stakeholders">Universities</a>
            <a href="/#stakeholders">Industry Partners</a>
            <Link to="/report-problem">Report a Problem</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} SamadhanSetu.
            Built for collaborative problem solving.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default PublicLayout;
