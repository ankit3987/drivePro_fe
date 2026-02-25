import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Booking = () => {
    const [vehicles, setVehicles] = useState([]);
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [withDriver, setWithDriver] = useState(false);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                const { data } = await axios.get('/api/vehicles');
                setVehicles(data);
            } catch (err) {
                setError('Failed to fetch vehicles');
            } finally {
                setLoading(false);
            }
        };
        fetchVehicles();
    }, []);

    const calculateTotal = () => {
        if (!selectedVehicle || !startDate || !endDate) return 0;
        const vehicle = vehicles.find((v) => v._id === selectedVehicle);
        if (!vehicle) return 0;

        const start = new Date(startDate);
        const end = new Date(endDate);
        const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

        if (days <= 0) return 0;

        let total = days * vehicle.pricePerDay;
        if (withDriver) total += days * 100; // $100/day for driver
        return total;
    };

    const handleBooking = async () => {
        if (!user) {
            setError('Please login to book a vehicle. You can login from the navigation bar.');
            return;
        }

        const totalPrice = calculateTotal();
        if (totalPrice <= 0) {
            setError('Please select valid start and end dates');
            return;
        }

        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };

            await axios.post('/api/bookings', {
                vehicle: selectedVehicle,
                startDate,
                endDate,
                totalPrice,
                bookingType: withDriver ? 'car_and_driver' : 'car_only'
            }, config);

            setSuccessMsg('Booking confirmed successfully!');
            setError('');
            setSelectedVehicle(null);
            setWithDriver(false);
            setStartDate('');
            setEndDate('');

            setTimeout(() => setSuccessMsg(''), 5000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to confirm booking');
        }
    };

    if (loading) return <div className="container" style={{ paddingTop: '120px', textAlign: 'center' }}>Loading vehicles...</div>;

    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '60px' }}>
            {error && <div style={{ background: 'var(--danger)', color: '#fff', padding: '12px', borderRadius: '8px', marginBottom: '20px' }}>{error}</div>}
            {successMsg && <div style={{ background: 'var(--success)', color: '#fff', padding: '12px', borderRadius: '8px', marginBottom: '20px' }}>{successMsg}</div>}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
                <div>
                    <h1 className="animate-enter" style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Select Your Vehicle</h1>
                    <p className="text-secondary animate-enter" style={{ animationDelay: '0.1s' }}>Experience uncompromising luxury.</p>
                </div>
                <div className="glass-card animate-enter" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '12px', animationDelay: '0.2s' }}>
                    <span style={{ fontWeight: 500 }}>Include Professional Driver (+$100/day)</span>
                    <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                        <input type="checkbox" checked={withDriver} onChange={() => setWithDriver(!withDriver)} style={{ opacity: 0, width: 0, height: 0 }} />
                        <span style={{
                            position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0,
                            backgroundColor: withDriver ? 'var(--primary-accent)' : 'var(--bg-secondary)',
                            transition: '.4s', borderRadius: '24px', border: '1px solid var(--border-glass)'
                        }}>
                            <span style={{
                                position: 'absolute', content: '""', height: '16px', width: '16px',
                                left: withDriver ? '30px' : '4px', bottom: '3px',
                                backgroundColor: withDriver ? '#000' : 'var(--text-secondary)',
                                transition: '.4s', borderRadius: '50%'
                            }}></span>
                        </span>
                    </label>
                </div>
            </div>

            <div className="grid-cards">
                {vehicles.map((v, i) => (
                    <div key={v._id} className="glass-card animate-enter" style={{ animationDelay: `${0.1 * (i + 1)}s`, padding: 0, overflow: 'hidden' }}>
                        <div style={{ height: '200px', width: '100%', background: `url(${v.image}) center/cover` }}></div>
                        <div style={{ padding: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{v.make} {v.model}</h3>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{v.category}</span>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span style={{ color: 'var(--primary-accent)', fontWeight: 700, fontSize: '1.2rem' }}>${v.pricePerDay}</span>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>/day</span>
                                </div>
                            </div>
                            <button
                                className={selectedVehicle === v._id ? 'btn-primary' : 'btn-secondary'}
                                style={{ width: '100%' }}
                                onClick={() => setSelectedVehicle(v._id)}
                            >
                                {selectedVehicle === v._id ? 'Selected' : 'Select Vehicle'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {selectedVehicle && (
                <div className="glass-card animate-enter" style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '20px', border: '1px solid var(--primary-accent)' }}>
                    <div>
                        <h3 style={{ marginBottom: '16px' }}>Booking Details</h3>
                        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Start Date</label>
                                <input type="date" className="input-premium" style={{ marginBottom: 0 }} value={startDate} onChange={(e) => setStartDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>End Date</label>
                                <input type="date" className="input-premium" style={{ marginBottom: 0 }} value={endDate} onChange={(e) => setEndDate(e.target.value)} min={startDate || new Date().toISOString().split('T')[0]} />
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-glass)', paddingTop: '20px', flexWrap: 'wrap', gap: '20px' }}>
                        <div>
                            <p className="text-secondary" style={{ marginBottom: '4px' }}>Total Price</p>
                            <h2 style={{ color: 'var(--primary-accent)', fontSize: '2rem' }}>${calculateTotal()}</h2>
                        </div>
                        <button className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }} onClick={handleBooking}>Confirm Reservation</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Booking;
