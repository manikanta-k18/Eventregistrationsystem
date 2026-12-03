import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  // Form States
  const [eventData, setEventData] = useState({ title: '', date: '', location: '' });
  const [formData, setFormData] = useState({ name: '', email: '', eventName: '' });

  // Fetch Data from Backend
  const fetchEvents = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/events');
      if (Array.isArray(res.data)) setEvents(res.data);
    } catch (err) {
      console.error("Error fetching events:", err);
      setEvents([]);
    }
  };

  const fetchRegistrations = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/registrations');
      if (Array.isArray(res.data)) setRegistrations(res.data);
    } catch (err) {
      console.error("Error fetching registrations:", err);
      setRegistrations([]);
    }
  };

  useEffect(() => {
    fetchEvents();
    fetchRegistrations();
  }, []);

  // Handle Event Creation
  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/events', eventData);
      alert('✅ Event Created Successfully!');
      setEventData({ title: '', date: '', location: '' });
      fetchEvents();
    } catch (err) {
      console.error("Error creating event:", err);
      alert('❌ Failed to create event. Make sure backend is running on port 5000.');
    }
  };

  // Handle Attendee Registration
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/register', formData);
      alert('✅ Registration Successful!');
      setFormData({ name: '', email: '', eventName: '' });
      fetchRegistrations();
    } catch (err) {
      console.error("Error registering:", err);
      alert('❌ Registration failed.');
    }
  };

  const inputStyle = { padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '15px', outline: 'none' };
  const btnStyle = (bg) => ({ background: bg, color: 'white', padding: '12px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' });

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif', background: '#f1f5f9" }}>
      
      {/* MODERN SIDEBAR */}
      <div style={{ width: '260px', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#fff', padding: '25px', boxShadow: '4px 0 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '22px', color: '#38bdf8', marginBottom: '35px', fontWeight: '700', letterSpacing: '0.5px' }}>✨ Event Manager</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {['dashboard', 'events', 'attendees', 'venues', 'profile'].map((tab) => (
            <li 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '14px 18px',
                cursor: 'pointer',
                borderRadius: '10px',
                marginBottom: '10px',
                textTransform: 'capitalize',
                fontWeight: activeTab === tab ? '600' : 'normal',
                background: activeTab === tab ? 'linear-gradient(90deg, #0284c7 0%, #38bdf8 100%)' : 'transparent',
                color: activeTab === tab ? '#ffffff' : '#94a3b8',
                transition: 'all 0.3s ease'
              }}
            >
              {tab === 'events' ? 'Manage Events' : tab}
            </li>
          ))}
        </ul>
      </div>

      {/* MAIN CONTENT AREA */}
      <div style={{ flex: 1, padding: '40px', background: '#f8fafc', overflowY: 'auto' }}>
        
        {/* 1. DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div>
            <h1 style={{ color: '#1e293b', marginBottom: '25px', fontSize: '28px' }}>Dashboard Overview</h1>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px', marginBottom: '35px' }}>
              <div style={{ background: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)', padding: '25px', borderRadius: '16px', borderLeft: '6px solid #0284c7', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#0369a1', fontSize: '16px' }}>Total Events</h3>
                <p style={{ fontSize: '32px', fontWeight: 'bold', margin: '0', color: '#0c4a6e' }}>{Array.isArray(events) ? events.length : 0}</p>
              </div>
              <div style={{ background: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)', padding: '25px', borderRadius: '16px', borderLeft: '6px solid #16a34a', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#15803d', fontSize: '16px' }}>Total Registrations</h3>
                <p style={{ fontSize: '32px', fontWeight: 'bold', margin: '0', color: '#14532d' }}>{Array.isArray(registrations) ? registrations.length : 0}</p>
              </div>
            </div>
            
            <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '15px' }}>📅 Upcoming Events</h2>
            {Array.isArray(events) && events.length > 0 ? (
              <div style={{ display: 'grid', gap: '12px' }}>
                {events.map((ev, idx) => (
                  <div key={idx} style={{ background: '#ffffff', padding: '16px 20px', borderRadius: '10px', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                    <strong style={{ fontSize: '16px', color: '#0f172a' }}>{ev.title}</strong>
                    <p style={{ margin: '5px 0 0 0', color: '#64748b', fontSize: '14px' }}>Date: {ev.date} | Location: {ev.location}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: '#64748b' }}>No events created yet. Go to 'Manage Events' to add one!</p>
            )}
          </div>
        )}

        {/* 2. MANAGE EVENTS */}
        {activeTab === 'events' && (
          <div>
            <h1 style={{ color: '#1e293b', marginBottom: '25px', fontSize: '28px' }}>Manage Events</h1>
            <form onSubmit={handleCreateEvent} style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '500px', background: '#ffffff', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', marginBottom: '35px' }}>
              <h3 style={{ margin: '0 0 10px 0', color: '#334155' }}>Create New Event</h3>
              <input type="text" placeholder="Event Title" value={eventData.title} onChange={e => setEventData({...eventData, title: e.target.value})} required style={inputStyle} />
              <input type="date" value={eventData.date} onChange={e => setEventData({...eventData, date: e.target.value})} required style={inputStyle} />
              <input type="text" placeholder="Location" value={eventData.location} onChange={e => setEventData({...eventData, location: e.target.value})} required style={inputStyle} />
              <button type="submit" style={btnStyle('#0284c7')}>Create Event</button>
            </form>

            <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '15px' }}>📋 All Created Events</h2>
            {Array.isArray(events) && events.map((ev, idx) => (
              <div key={idx} style={{ background: '#fff', padding: '15px 20px', marginBottom: '10px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <strong>{ev.title}</strong> — {ev.date} ({ev.location})
              </div>
            ))}
          </div>
        )}

        {/* 3. ATTENDEES */}
        {activeTab === 'attendees' && (
          <div>
            <h1 style={{ color: '#1e293b', marginBottom: '25px', fontSize: '28px' }}>Manage Attendees</h1>
            <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '500px', background: '#ffffff', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', marginBottom: '35px' }}>
              <h3 style={{ margin: '0 0 10px 0', color: '#334155' }}>Register for Event</h3>
              <input type="text" placeholder="Attendee Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required style={inputStyle} />
              <input type="email" placeholder="Attendee Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required style={inputStyle} />
              <select value={formData.eventName} onChange={e => setFormData({...formData, eventName: e.target.value})} required style={inputStyle}>
                <option value="">-- Select Event --</option>
                {Array.isArray(events) && events.map((ev, idx) => <option key={idx} value={ev.title}>{ev.title}</option>)}
              </select>
              <button type="submit" style={btnStyle('#16a34a')}>Register Attendee</button>
            </form>

            <h2 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '15px' }}>Registered List</h2>
            {Array.isArray(registrations) && registrations.map((reg, idx) => (
              <div key={idx} style={{ background: '#fff', padding: '12px 18px', marginBottom: '8px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <strong>{reg.name}</strong> ({reg.email}) registered for <span style={{ color: '#0284c7' }}>{reg.eventName}</span>
              </div>
            ))}
          </div>
        )}

        {/* 4. VENUES */}
        {activeTab === 'venues' && (
          <div>
            <h1 style={{ color: '#1e293b', marginBottom: '25px', fontSize: '28px' }}>Event Venues</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              {['Audience Hall A - Main Block', 'Convention Center - Block B', 'Tech Lab 3 - Digital Wing'].map((venue, i) => (
                <div key={i} style={{ background: '#ffffff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
                  <h3 style={{ color: '#0284c7', marginTop: 0 }}>{venue}</h3>
                  <p style={{ color: '#64748b', fontSize: '14px' }}>Capacity: 250+ Attendees</p>
                  <span style={{ background: '#dcfce7', color: '#15803d', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>Available</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. PROFILE */}
        {activeTab === 'profile' && (
          <div>
            <h1 style={{ color: '#1e293b', marginBottom: '25px', fontSize: '28px' }}>Admin Profile</h1>
            <div style={{ background: '#ffffff', padding: '30px', borderRadius: '16px', maxWidth: '500px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
                <div style={{ width: '70px', height: '70px', background: '#0284c7', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: 'bold' }}>A</div>
                <div>
                  <h3 style={{ margin: 0, color: '#0f172a' }}>kalla.manikanta</h3>
                  <p style={{ margin: '5px 0 0 0', color: '#64748b' }}>MAIN@eventmanager.com</p>
                </div>
              </div>
              <hr style={{ border: '0', borderTop: '1px solid #e2e8f0', margin: '20px 0' }} />
              <p style={{ color: '#475569', margin: '0 0 10px 0' }}><strong>Role:</strong> Super Admin</p>
              <p style={{ color: '#475569', margin: '0' }}><strong>System Status:</strong> Connected to MongoDB 🚀</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;