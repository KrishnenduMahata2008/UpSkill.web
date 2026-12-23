import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Menu, X, LogOut, LayoutDashboard, Flame } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { user, enrolledIds, streakDays, openAuthModal, logout } = useApp();
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = search.trim();
    navigate(q ? `/batches?q=${encodeURIComponent(q)}` : '/batches');
    setMenuOpen(false);
  };

  return (
    <>
      <div className="top-strip">
        New Year Coding Carnival is LIVE — Use code{' '}
        <span className="top-strip-code">CODE500</span> for ₹500 OFF or{' '}
        <span className="top-strip-code">WELCOME20</span> for 20% OFF on any batch!{' '}
        <strong>2 Starter Batches FREE</strong>
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">&lt;CW/&gt;</span>
            <span>
              Code<em>Wallah</em>
            </span>
          </Link>

          <nav className="nav-links">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/batches" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              All Batches
            </NavLink>
            <NavLink to="/tests" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Test Series
            </NavLink>
            <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              My Learning ({enrolledIds.length})
            </NavLink>
          </nav>

          <form className="nav-search" onSubmit={handleSearch}>
            <Search size={16} className="nav-search-icon" />
            <input
              type="text"
              placeholder="Search DSA, React, AI, Python..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </form>

          <div className="nav-actions">
            {user ? (
              <>
                <span
                  className="hide-mobile"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 13,
                    fontWeight: 700,
                    color: '#D97706',
                    background: '#FFFBEB',
                    padding: '6px 10px',
                    borderRadius: 999,
                    border: '1px solid #FDE68A',
                  }}
                  title="Learning Streak"
                >
                  <Flame size={14} /> {streakDays}d
                </span>
                <Link to="/dashboard" className="user-pill hide-mobile">
                  <span className="user-avatar">
                    {user.name
                      .split(' ')
                      .map((w) => w[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()}
                  </span>
                  <span>{user.name.split(' ')[0]}</span>
                </Link>
                <button
                  className="btn btn-ghost btn-sm hide-mobile"
                  onClick={logout}
                  title="Logout"
                >
                  <LogOut size={16} />
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-outline btn-sm mobile-login-btn"
                  onClick={() => openAuthModal('login')}
                >
                  Login
                </button>
                <button
                  className="btn btn-primary btn-sm hide-mobile"
                  onClick={() => openAuthModal('signup')}
                >
                  Register Free
                </button>
              </>
            )}

            <button
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
          <form onSubmit={handleSearch} style={{ position: 'relative' }}>
            <Search size={16} className="nav-search-icon" />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: 38 }}
              placeholder="Search batches..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </form>
          <NavLink to="/" end className="nav-link" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/batches" className="nav-link" onClick={() => setMenuOpen(false)}>All Batches</NavLink>
          <NavLink to="/tests" className="nav-link" onClick={() => setMenuOpen(false)}>Test Series &amp; Quizzes</NavLink>
          <NavLink to="/dashboard" className="nav-link" onClick={() => setMenuOpen(false)}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <LayoutDashboard size={15} /> Student Dashboard ({enrolledIds.length})
            </span>
          </NavLink>
          <div style={{ display: 'flex', gap: 10, paddingTop: 6 }}>
            {user ? (
              <button className="btn btn-outline btn-block" onClick={() => { logout(); setMenuOpen(false); }}>
                Logout ({user.name})
              </button>
            ) : (
              <>
                <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => { openAuthModal('login'); setMenuOpen(false); }}>
                  Login
                </button>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => { openAuthModal('signup'); setMenuOpen(false); }}>
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
