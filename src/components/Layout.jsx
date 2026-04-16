import { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Bot, Users, CheckSquare, BookOpen,
  Store, Settings as SettingsIcon, Bell, Search, Menu, X,
  Sparkles, Moon, Sun, User
} from 'lucide-react';
import { useSettingsStore, useUserStore } from '../store';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/ai', icon: Bot, label: 'AI Assistant' },
  { path: '/community', icon: Users, label: 'Comunidad' },
  { path: '/productivity', icon: CheckSquare, label: 'Productividad' },
  { path: '/learning', icon: BookOpen, label: 'Aprendizaje' },
  { path: '/marketplace', icon: Store, label: 'Marketplace' },
  { path: '/settings', icon: SettingsIcon, label: 'Configuración' }
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const { theme, setTheme } = useSettingsStore();
  const { user } = useUserStore();
  const location = useLocation();

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 80 }}
        className="sidebar"
      >
        <div className="sidebar-header">
          <motion.div className="logo" whileHover={{ scale: 1.05 }}>
            <Sparkles size={32} className="logo-icon" />
            {sidebarOpen && <span className="logo-text text-gradient">Nexus AI</span>}
          </motion.div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
            >
              <item.icon size={22} />
              {sidebarOpen && <span>{item.label}</span>}
              {location.pathname === item.path && (
                <motion.div
                  layoutId="activeNav"
                  className="nav-indicator"
                />
              )}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="theme-toggle"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Bar */}
        <header className="top-bar">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="menu-toggle"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className={`search-bar ${searchOpen ? 'open' : ''}`}>
            <Search size={18} />
            <input
              type="text"
              placeholder="Buscar..."
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setSearchOpen(false)}
            />
          </div>

          <div className="top-bar-actions">
            <button className="notification-btn">
              <Bell size={20} />
              <span className="notification-badge">3</span>
            </button>
            <div className="user-avatar">
              {user?.photoURL ? (
                <img src={user.photoURL} alt="User" />
              ) : (
                <User size={20} />
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="page-content">
          <Outlet />
        </div>
      </main>

      <style jsx>{`
        .app-layout {
          display: flex;
          min-height: 100vh;
          background: var(--color-bg-primary);
        }

        .sidebar {
          background: var(--color-bg-secondary);
          border-right: 1px solid var(--color-border-primary);
          display: flex;
          flex-direction: column;
          position: fixed;
          height: 100vh;
          z-index: var(--z-fixed);
          overflow: hidden;
        }

        .sidebar-header {
          padding: var(--spacing-xl);
          border-bottom: 1px solid var(--color-border-secondary);
        }

        .logo {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
        }

        .logo-icon {
          color: var(--color-accent-primary);
        }

        .logo-text {
          font-size: 1.5rem;
          font-weight: 700;
        }

        .sidebar-nav {
          flex: 1;
          padding: var(--spacing-lg);
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          padding: var(--spacing-md);
          border-radius: var(--radius-lg);
          color: var(--color-text-secondary);
          text-decoration: none;
          transition: all var(--transition-fast);
          position: relative;
        }

        .nav-item:hover {
          background: var(--color-bg-glass);
          color: var(--color-text-primary);
        }

        .nav-item.active {
          background: var(--color-bg-glass);
          color: var(--color-accent-primary);
        }

        .nav-indicator {
          position: absolute;
          right: 0;
          width: 3px;
          height: 60%;
          background: var(--color-accent-gradient);
          border-radius: var(--radius-full);
        }

        .sidebar-footer {
          padding: var(--spacing-lg);
          border-top: 1px solid var(--color-border-secondary);
        }

        .theme-toggle {
          padding: var(--spacing-md);
          border-radius: var(--radius-lg);
          color: var(--color-text-secondary);
          transition: all var(--transition-fast);
        }

        .theme-toggle:hover {
          background: var(--color-bg-glass);
          color: var(--color-text-primary);
        }

        .main-content {
          flex: 1;
          margin-left: 280px;
          display: flex;
          flex-direction: column;
        }

        .top-bar {
          display: flex;
          align-items: center;
          gap: var(--spacing-lg);
          padding: var(--spacing-lg) var(--spacing-xl);
          background: var(--color-bg-secondary);
          border-bottom: 1px solid var(--color-border-primary);
          position: sticky;
          top: 0;
          z-index: var(--z-sticky);
        }

        .menu-toggle {
          padding: var(--spacing-sm);
          border-radius: var(--radius-md);
          color: var(--color-text-secondary);
        }

        .menu-toggle:hover {
          background: var(--color-bg-glass);
        }

        .search-bar {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          background: var(--color-bg-tertiary);
          padding: var(--spacing-sm) var(--spacing-md);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border-primary);
          transition: all var(--transition-base);
          width: 300px;
        }

        .search-bar.open {
          width: 400px;
          border-color: var(--color-accent-primary);
        }

        .search-bar input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: var(--color-text-primary);
        }

        .top-bar-actions {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          margin-left: auto;
        }

        .notification-btn {
          position: relative;
          padding: var(--spacing-sm);
          border-radius: var(--radius-md);
          color: var(--color-text-secondary);
        }

        .notification-btn:hover {
          background: var(--color-bg-glass);
        }

        .notification-badge {
          position: absolute;
          top: 0;
          right: 0;
          background: var(--color-error);
          color: white;
          font-size: 0.65rem;
          padding: 2px 5px;
          border-radius: var(--radius-full);
        }

        .user-avatar {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-full);
          background: var(--color-accent-gradient);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
        }

        .user-avatar img {
          width: 100%;
          height: 100%;
          border-radius: var(--radius-full);
          object-fit: cover;
        }

        .page-content {
          flex: 1;
          padding: var(--spacing-xl);
          overflow-y: auto;
        }

        @media (max-width: 768px) {
          .sidebar {
            transform: translateX(-100%);
          }

          .main-content {
            margin-left: 0;
          }
        }
      `}</style>
    </div>
  );
}
