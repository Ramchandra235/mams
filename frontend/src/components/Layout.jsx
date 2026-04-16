import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Shield, LayoutDashboard, ShoppingCart, ArrowRightLeft, Users, LogOut } from 'lucide-react';

export default function Layout() {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();

  if (!user) return <Outlet />;

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Purchases', path: '/purchases', icon: <ShoppingCart size={20} />, roles: ['Admin', 'Logistics'] },
    { name: 'Transfers', path: '/transfers', icon: <ArrowRightLeft size={20} />, roles: ['Admin', 'Logistics'] },
    { name: 'Assignments', path: '/assignments', icon: <Users size={20} />, roles: ['Admin', 'Commander'] },
  ];

  return (
    <div className="app-container">
      <div className="sidebar">
        <h2 className="sidebar-title">
          <Shield style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
          MAMS
        </h2>
        <div style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          <div>Logged in as</div>
          <div style={{ color: 'var(--text-main)', fontWeight: 'bold' }}>{user.name}</div>
          <div style={{ marginTop: '0.25rem', padding: '0.25rem 0.5rem', backgroundColor: 'var(--bg-dark)', display: 'inline-block', borderRadius: '4px', fontSize: '0.75rem' }}>{user.role}</div>
        </div>
        <ul className="nav-links">
          {navItems.filter(item => !item.roles || item.roles.includes(user.role)).map(item => (
            <li key={item.name}>
              <Link to={item.path} className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}>
                {item.icon} {item.name}
              </Link>
            </li>
          ))}
        </ul>
        <div style={{ marginTop: 'auto', padding: '1.5rem' }}>
          <button className="btn btn-danger" style={{ width: '100%' }} onClick={logout}>
            <LogOut size={20} /> Logout
          </button>
        </div>
      </div>
      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
}
