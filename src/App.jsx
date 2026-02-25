import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Car, User as UserIcon, LogOut, ShieldCheck } from 'lucide-react';
import Booking from './pages/Booking';
import Login from './pages/Login';
import Admin from './pages/Admin';
import { AuthProvider, AuthContext } from './context/AuthContext';

// Home Content
const Home = () => (
  <div className="container" style={{ paddingTop: '100px', textAlign: 'center' }}>
    <h1 className="animate-enter" style={{ fontSize: '3rem', marginBottom: '20px' }}>Experience Premium Mobility</h1>
    <p className="text-secondary animate-enter" style={{ marginBottom: '40px', fontSize: '1.2rem', animationDelay: '0.1s' }}>
      Book luxury cars with professional drivers in just a few clicks.
    </p>
    <div className="animate-enter" style={{ animationDelay: '0.2s' }}>
      <Link to="/booking">
        <button className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>Book Now</button>
      </Link>
    </div>
  </div>
);

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav style={{ position: 'fixed', top: 0, width: '100%', padding: '20px 0', background: 'rgba(10,10,10,0.8)', backdropFilter: 'blur(10px)', zIndex: 100, borderBottom: '1px solid var(--border-glass)' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Car size={32} color="var(--primary-accent)" />
          <span style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1.5rem', letterSpacing: '1px' }}>DRIVE<span style={{ color: 'var(--primary-accent)' }}>NOW</span></span>
        </Link>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link to="/booking" className="btn-secondary" style={{ padding: '8px 16px' }}>Bookings</Link>
          {user?.role === 'admin' && (
            <Link to="/admin" className="btn-secondary" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}><ShieldCheck size={18} /> Admin</Link>
          )}
          {user ? (
            <button onClick={logout} className="btn-primary" style={{ padding: '8px 16px' }}><LogOut size={18} /> Logout</button>
          ) : (
            <Link to="/login" className="btn-primary" style={{ padding: '8px 16px' }}><UserIcon size={18} /> Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
