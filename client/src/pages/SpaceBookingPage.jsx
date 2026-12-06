import { useState, useEffect } from 'react';
import { api } from '../lib/api';

export default function SpaceBookingPage() {
  const [spaces, setSpaces] = useState([]);
  const [form, setForm] = useState({ spaceId: '', date: '', startTime: '', endTime: '' });
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => { 
    api.get('/spaces')
      .then(res => setSpaces(res.data))
      .catch(err => console.error("Failed to load spaces", err)); 
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ type: '', text: '' });
    
    try {
      await api.post('/bookings', form);
      setMsg({ type: 'success', text: 'Space booked successfully! We look forward to seeing you.' });
      setForm({ spaceId: '', date: '', startTime: '', endTime: '' }); // Reset form
    } catch (err) { 
      setMsg({ type: 'error', text: err.response?.data?.message || 'Error booking space. It might be taken.' }); 
    } finally {
      setLoading(false);
    }
  };

  const selectedSpace = spaces.find(s => s.id.toString() === form.spaceId);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="page-title">Book a Study Space</h1>
        <p className="page-subtitle">Reserve a quiet room for deep focus or group study.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2rem', alignItems: 'start' }}>
        
        {/* Left Side: Form */}
        <div className="card" style={{ padding: '2.5rem' }}>
          {msg.text && (
            <div style={{ 
              padding: '1rem', marginBottom: '1.5rem', borderRadius: 'var(--radius-md)', 
              backgroundColor: msg.type === 'error' ? 'var(--danger-bg)' : '#ecfdf5',
              color: msg.type === 'error' ? 'var(--danger)' : 'var(--success)',
              border: `1px solid ${msg.type === 'error' ? '#fca5a5' : '#6ee7b7'}`,
              fontWeight: '500'
            }}>
              {msg.text}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">1. Select a Room</label>
              <select required value={form.spaceId} onChange={e => setForm({...form, spaceId: e.target.value})} className="form-select" style={{ padding: '0.8rem' }}>
                <option value="">-- Choose a space --</option>
                {spaces.map(s => <option key={s.id} value={s.id}>{s.name} (Capacity: {s.capacity})</option>)}
              </select>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.5rem' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">2. Date</label>
                <input type="date" required value={form.date} onChange={e => setForm({...form, date: e.target.value})} className="form-input" />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.5rem' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">3. Start Time</label>
                <input type="time" required value={form.startTime} onChange={e => setForm({...form, startTime: e.target.value})} className="form-input" />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">4. End Time</label>
                <input type="time" required value={form.endTime} onChange={e => setForm({...form, endTime: e.target.value})} className="form-input" />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', padding: '1rem', marginTop: '1.5rem', fontSize: '1.05rem' }}>
              {loading ? 'Checking Availability...' : 'Confirm Booking'}
            </button>
          </form>
        </div>

        {/* Right Side: Summary Panel */}
        <div className="card" style={{ backgroundColor: 'var(--bg-color)', position: 'sticky', top: '100px' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
            Booking Summary
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.95rem' }}>
            
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '1.2rem' }}>🏛️</span>
              <div>
                <span className="text-muted" style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Space</span>
                <p style={{ fontWeight: '600', color: selectedSpace ? 'var(--text-main)' : 'var(--text-muted)' }}>
                  {selectedSpace ? selectedSpace.name : 'Not selected'}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '1.2rem' }}>📅</span>
              <div>
                <span className="text-muted" style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Date</span>
                <p style={{ fontWeight: '600', color: form.date ? 'var(--text-main)' : 'var(--text-muted)' }}>
                  {form.date ? new Date(form.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'Not selected'}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '1.2rem' }}>⏰</span>
              <div>
                <span className="text-muted" style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Time</span>
                <p style={{ fontWeight: '600', color: (form.startTime && form.endTime) ? 'var(--text-main)' : 'var(--text-muted)' }}>
                  {(form.startTime && form.endTime) ? `${form.startTime} — ${form.endTime}` : 'Not selected'}
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
