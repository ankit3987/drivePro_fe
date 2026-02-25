import React, { useState, useEffect, useContext } from 'react';
import { Users, Car, CalendarCheck } from 'lucide-react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
    const [stats, setStats] = useState({ bookings: 0, vehicles: 0, drivers: 0 });
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/');
            return;
        }

        const fetchAdminData = async () => {
            try {
                const configAdmin = { headers: { Authorization: `Bearer ${user.token}` } };
                // Vehicles and drivers might be public, but bookings is admin
                const [bookingsRes, vehiclesRes, driversRes] = await Promise.all([
                    axios.get('/api/bookings', configAdmin),
                    axios.get('/api/vehicles'),
                    axios.get('/api/drivers')
                ]);

                const bookings = bookingsRes.data;
                const vehicles = vehiclesRes.data;
                const drivers = driversRes.data;

                setStats({
                    bookings: bookings.length,
                    vehicles: vehicles.length,
                    drivers: drivers.length
                });

                // Sort by latest and slice
                setRecentOrders(bookings.reverse().slice(0, 10));
            } catch (err) {
                setError('Failed to fetch admin data');
            } finally {
                setLoading(false);
            }
        };

        fetchAdminData();
    }, [user, navigate]);

    if (loading) return <div className="container" style={{ paddingTop: '120px', textAlign: 'center' }}>Loading dashboard...</div>;

    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '60px' }}>
            {error && <div style={{ background: 'var(--danger)', color: '#fff', padding: '12px', borderRadius: '8px', marginBottom: '20px' }}>{error}</div>}

            <h1 className="animate-enter" style={{ marginBottom: '40px' }}>Admin Dashboard</h1>

            <div className="grid-cards animate-enter" style={{ animationDelay: '0.1s', marginBottom: '40px' }}>
                <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ padding: '16px', background: 'rgba(250, 204, 21, 0.1)', borderRadius: '12px', color: 'var(--primary-accent)' }}>
                        <CalendarCheck size={32} />
                    </div>
                    <div>
                        <p className="text-secondary" style={{ marginBottom: '4px' }}>Total Bookings</p>
                        <h3 style={{ fontSize: '2rem' }}>{stats.bookings}</h3>
                    </div>
                </div>
                <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ padding: '16px', background: 'rgba(34, 197, 94, 0.1)', borderRadius: '12px', color: 'var(--success)' }}>
                        <Car size={32} />
                    </div>
                    <div>
                        <p className="text-secondary" style={{ marginBottom: '4px' }}>Total Vehicles</p>
                        <h3 style={{ fontSize: '2rem' }}>{stats.vehicles}</h3>
                    </div>
                </div>
                <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ padding: '16px', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '12px', color: '#38bdf8' }}>
                        <Users size={32} />
                    </div>
                    <div>
                        <p className="text-secondary" style={{ marginBottom: '4px' }}>Total Drivers</p>
                        <h3 style={{ fontSize: '2rem' }}>{stats.drivers}</h3>
                    </div>
                </div>
            </div>

            <h2 className="animate-enter" style={{ animationDelay: '0.2s', marginBottom: '20px' }}>Recent Orders</h2>
            <div className="glass-card animate-enter" style={{ animationDelay: '0.3s', padding: 0, overflow: 'hidden', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
                    <thead>
                        <tr style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-glass)' }}>
                            <th style={{ padding: '16px 24px', fontWeight: 500, color: 'var(--text-secondary)' }}>ID</th>
                            <th style={{ padding: '16px 24px', fontWeight: 500, color: 'var(--text-secondary)' }}>Customer</th>
                            <th style={{ padding: '16px 24px', fontWeight: 500, color: 'var(--text-secondary)' }}>Vehicle</th>
                            <th style={{ padding: '16px 24px', fontWeight: 500, color: 'var(--text-secondary)' }}>Dates</th>
                            <th style={{ padding: '16px 24px', fontWeight: 500, color: 'var(--text-secondary)' }}>Type</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentOrders.length === 0 ? (
                            <tr>
                                <td colSpan="5" style={{ padding: '24px', textAlign: 'center', color: 'var(--text-secondary)' }}>No recent orders found</td>
                            </tr>
                        ) : (
                            recentOrders.map((order) => (
                                <tr key={order._id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                                    <td style={{ padding: '16px 24px' }}>#{order._id.substring(order._id.length - 6).toUpperCase()}</td>
                                    <td style={{ padding: '16px 24px' }}>{order.user?.name || 'Unknown User'}</td>
                                    <td style={{ padding: '16px 24px' }}>{order.vehicle?.make} {order.vehicle?.model}</td>
                                    <td style={{ padding: '16px 24px', fontSize: '0.9rem' }}>
                                        {new Date(order.startDate).toLocaleDateString()} - {new Date(order.endDate).toLocaleDateString()}
                                    </td>
                                    <td style={{ padding: '16px 24px' }}>
                                        <span style={{ padding: '4px 12px', background: 'var(--bg-secondary)', borderRadius: '20px', fontSize: '0.85rem' }}>
                                            {order.bookingType === 'car_and_driver' ? 'Car + Driver' : 'Car Only'}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Admin;
