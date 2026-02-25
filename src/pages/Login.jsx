import React, { useState, useContext } from 'react';
import { User, Lock, Mail } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const { login, register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        let res;
        if (isLogin) {
            res = await login(email, password);
        } else {
            res = await register(name, email, password);
        }

        if (res.success) {
            navigate('/booking');
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="container flex-center" style={{ minHeight: '100vh', paddingTop: '80px' }}>
            <div className="glass-card animate-enter" style={{ width: '100%', maxWidth: '400px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '24px', fontSize: '2rem' }}>
                    {isLogin ? 'Welcome Back' : 'Create Account'}
                </h2>
                {error && <p style={{ color: 'var(--danger)', marginBottom: '16px', textAlign: 'center', fontSize: '0.9rem' }}>{error}</p>}

                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div style={{ position: 'relative' }}>
                            <User size={20} style={{ position: 'absolute', top: '14px', left: '16px', color: 'var(--text-secondary)' }} />
                            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required={!isLogin} className="input-premium" placeholder="Full Name" style={{ paddingLeft: '48px' }} />
                        </div>
                    )}
                    <div style={{ position: 'relative' }}>
                        <Mail size={20} style={{ position: 'absolute', top: '14px', left: '16px', color: 'var(--text-secondary)' }} />
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="input-premium" placeholder="Email Address" style={{ paddingLeft: '48px' }} />
                    </div>
                    <div style={{ position: 'relative' }}>
                        <Lock size={20} style={{ position: 'absolute', top: '14px', left: '16px', color: 'var(--text-secondary)' }} />
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="input-premium" placeholder="Password" style={{ paddingLeft: '48px' }} />
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '8px' }}>
                        {isLogin ? 'Sign In' : 'Sign Up'}
                    </button>
                </form>
                <p style={{ textAlign: 'center', marginTop: '24px', color: 'var(--text-secondary)' }}>
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <span
                        style={{ color: 'var(--primary-accent)', cursor: 'pointer', fontWeight: 600 }}
                        onClick={() => { setIsLogin(!isLogin); setError(''); }}
                    >
                        {isLogin ? 'Sign up' : 'Sign in'}
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Login;

