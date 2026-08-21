import { useState } from 'react';
import { Bell, CheckCircle2, Megaphone, Radio, Send, Smartphone } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PageFillerExtra from '../components/PageFillerExtra';

const channels = ['SMS', 'Push Notification', 'Radio Relay', 'Siren', 'Email'];
const regions = ['All Regions', 'Chennai', 'Kochi', 'Hyderabad', 'Bengaluru', 'Mumbai', 'Delhi'];
const alerts = [
  { id: 'B-001', title: 'Flash Flood Warning', region: 'Chennai', channels: ['SMS', 'Push Notification', 'Siren'], sent: '09:40 AM', recipients: '2.1M', status: 'Delivered' },
  { id: 'B-002', title: 'Cyclone Alert - Landfall Imminent', region: 'Kochi', channels: ['SMS', 'Radio Relay'], sent: '08:15 AM', recipients: '1.3M', status: 'Delivered' },
  { id: 'B-003', title: 'Evacuation Order – Zone 4', region: 'Chennai', channels: ['SMS', 'Push Notification', 'Radio Relay', 'Siren'], sent: 'Yesterday', recipients: '340K', status: 'Delivered' },
];

export default function AdminBroadcast() {
  const [sel, setSel] = useState([]);
  const [region, setRegion] = useState('All Regions');
  const [priority, setPriority] = useState('High');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const toggle = (ch) => setSel(prev => prev.includes(ch) ? prev.filter(x => x !== ch) : [...prev, ch]);
  const sendBroadcast = () => { setSent(true); setTimeout(() => setSent(false), 3000); };

  return (
    <>
      <PageHeader title="Broadcast & Mass Alerts">
        <span style={{ display: 'flex', alignItems: 'center', gap: '.4rem', padding: '.45rem .9rem', borderRadius: '99px', background: '#fff7e6', color: '#b45309', fontWeight: 700, fontSize: '.75rem' }}>
          <Bell size={14} /> Live Broadcast System
        </span>
      </PageHeader>

      {/* Hero */}
      <div className="admin-ops-hero">
        <img src="https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1200&q=80" alt="Emergency broadcast tower" />
        <div className="admin-ops-hero__overlay">
          <small>MULTI-CHANNEL ALERT SYSTEM</small>
          <h2>Send mass emergency alerts instantly.</h2>
          <p>Reach millions of citizens via SMS, push, radio, sirens, and email with a single dispatch.</p>
        </div>
      </div>

      {/* Compose Panel */}
      <section className="admin-section-block">
        <div className="admin-section-header">
          <div><small className="admin-eyebrow">COMPOSE</small><h2>New broadcast message</h2></div>
        </div>
        <div className="admin-broadcast-compose">
          {/* Region select */}
          <div className="admin-broadcast-row">
            <label>Target Region</label>
            <div className="admin-radio-group" style={{ flexWrap: 'wrap' }}>
              {regions.map(r => (
                <label key={r} className={`admin-radio-label ${region === r ? 'active' : ''}`}>
                  <input type="radio" name="region" value={r} checked={region === r} onChange={() => setRegion(r)} /> {r}
                </label>
              ))}
            </div>
          </div>

          {/* Priority */}
          <div className="admin-broadcast-row">
            <label>Priority Level</label>
            <div className="admin-radio-group">
              {['Low', 'Medium', 'High', 'Critical'].map(p => (
                <label key={p} className={`admin-radio-label ${priority === p ? 'active' : ''}`}>
                  <input type="radio" name="priority" value={p} checked={priority === p} onChange={() => setPriority(p)} /> {p}
                </label>
              ))}
            </div>
          </div>

          {/* Channels (checkboxes via toggle buttons) */}
          <div className="admin-broadcast-row">
            <label>Broadcast Channels</label>
            <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
              {channels.map(ch => (
                <button key={ch} className={`admin-channel-btn ${sel.includes(ch) ? 'active' : ''}`} onClick={() => toggle(ch)}>
                  {ch === 'SMS' && <Smartphone size={13} />}
                  {ch === 'Push Notification' && <Bell size={13} />}
                  {ch === 'Radio Relay' && <Radio size={13} />}
                  {ch === 'Siren' && <Megaphone size={13} />}
                  {ch === 'Email' && <Send size={13} />}
                  {ch} {sel.includes(ch) && <CheckCircle2 size={12} />}
                </button>
              ))}
            </div>
          </div>

          {/* Message */}
          <div className="admin-broadcast-row">
            <label>Message Content</label>
            <textarea
              className="admin-broadcast-textarea"
              placeholder="Type your emergency alert message here…"
              value={message}
              onChange={e => setMessage(e.target.value)}
              rows={4}
            />
          </div>

          <button className={`admin-send-btn ${sent ? 'admin-send-btn--done' : ''}`} onClick={sendBroadcast} disabled={sent || !message.trim() || sel.length === 0}>
            {sent ? <><CheckCircle2 size={16} /> Broadcast Sent!</> : <><Send size={16} /> Dispatch Broadcast</>}
          </button>
        </div>
      </section>

      {/* History */}
      <section className="admin-section-block">
        <div className="admin-section-header">
          <div><small className="admin-eyebrow">HISTORY</small><h2>Recent broadcasts</h2></div>
        </div>
        <div className="admin-incident-list">
          {alerts.map(a => (
            <div key={a.id} className="admin-incident-row admin-incident--moderate">
              <div className="admin-incident-meta">
                <span className="admin-incident-code">{a.id}</span>
                <span className="admin-incident-type">{a.title}</span>
                <span className="admin-incident-area">{a.region}</span>
              </div>
              <div className="admin-incident-right">
                <span style={{ fontSize: '.7rem', color: '#617671' }}>{a.channels.join(', ')}</span>
                <span className="admin-status-pill resolved">{a.status}</span>
                <small>{a.sent} · {a.recipients} recipients</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PageFillerExtra type="alerts" />
    </>
  );
}
