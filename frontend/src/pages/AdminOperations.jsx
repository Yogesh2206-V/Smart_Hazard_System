import { useState } from 'react';
import { AlertTriangle, CheckCircle2, MapPin, Radio, RefreshCw, Truck, Users, Zap } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PageFillerExtra from '../components/PageFillerExtra';

const units = [
  { id: 'U-01', name: 'Alpha Response Team', type: 'Water Rescue', status: 'Deployed', location: 'Adyar, Chennai', members: 6 },
  { id: 'U-02', name: 'Bravo Medical Unit', type: 'Medical', status: 'Standby', location: 'Tambaram', members: 4 },
  { id: 'U-03', name: 'Charlie Logistics', type: 'Supply Chain', status: 'En Route', location: 'Velachery', members: 8 },
  { id: 'U-04', name: 'Delta Rescue Squad', type: 'Search & Rescue', status: 'Deployed', location: 'Mylapore', members: 5 },
  { id: 'U-05', name: 'Echo Air Support', type: 'Aerial', status: 'Standby', location: 'Chennai Airport', members: 3 },
];

const threatLevels = ['Normal', 'Elevated', 'High', 'Critical'];

export default function AdminOperations() {
  const [threat, setThreat] = useState('High');
  const [sector, setSector] = useState('all');
  const [dispatched, setDispatched] = useState([]);

  const dispatch = (id) => setDispatched(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const filtered = sector === 'all' ? units : units.filter(u => u.status.toLowerCase().replace(' ', '-') === sector);

  return (
    <>
      <PageHeader title="Operations Command Center">
        <span style={{ display: 'flex', alignItems: 'center', gap: '.4rem', padding: '.45rem .9rem', borderRadius: '99px', background: threat === 'Critical' ? '#fff1ee' : threat === 'High' ? '#fff7e6' : '#edf9f4', color: threat === 'Critical' ? '#c53c3c' : threat === 'High' ? '#b45309' : '#176151', fontWeight: 700, fontSize: '.75rem' }}>
          <Zap size={14} /> Threat: {threat}
        </span>
      </PageHeader>

      {/* Hero banner */}
      <div className="admin-ops-hero">
        <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80" alt="Emergency operations dispatch" />
        <div className="admin-ops-hero__overlay">
          <small>REAL-TIME COMMAND DISPATCH</small>
          <h2>Monitor and direct all active field operations.</h2>
          <p>Deploy units, update threat levels, and track telemetry across all response sectors.</p>
        </div>
      </div>

      {/* Threat Level Selector */}
      <section className="admin-control-panel">
        <div className="admin-control-header">
          <div>
            <small className="admin-eyebrow">THREAT ASSESSMENT</small>
            <h3>Current alert level</h3>
          </div>
          <div className="admin-radio-group">
            {threatLevels.map(lvl => (
              <label key={lvl} className={`admin-radio-label ${threat === lvl ? 'active' : ''}`}>
                <input type="radio" name="threat" value={lvl} checked={threat === lvl} onChange={() => setThreat(lvl)} />
                {lvl}
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* Unit Filter + List */}
      <section className="admin-section-block">
        <div className="admin-section-header">
          <div>
            <small className="admin-eyebrow">FIELD UNITS</small>
            <h2>Deployed teams</h2>
          </div>
          <div className="admin-radio-group">
            {['all', 'deployed', 'standby', 'en-route'].map(s => (
              <label key={s} className={`admin-radio-label ${sector === s ? 'active' : ''}`}>
                <input type="radio" name="sector" value={s} checked={sector === s} onChange={() => setSector(s)} />
                {s === 'all' ? 'All Units' : s.charAt(0).toUpperCase() + s.slice(1).replace('-', ' ')}
              </label>
            ))}
          </div>
        </div>

        <div className="admin-unit-grid">
          {filtered.map(unit => (
            <div key={unit.id} className={`admin-unit-card ${dispatched.includes(unit.id) ? 'admin-unit-card--active' : ''}`}>
              <div className="admin-unit-card__head">
                <span className="admin-unit-id">{unit.id}</span>
                <span className={`admin-status-pill ${unit.status === 'Deployed' ? 'active' : unit.status === 'Standby' ? 'monitoring' : 'resolved'}`}>{unit.status}</span>
              </div>
              <h4>{unit.name}</h4>
              <p>{unit.type} · <Users size={12} /> {unit.members} members</p>
              <div className="admin-unit-card__location"><MapPin size={13} /> {unit.location}</div>
              <div className="admin-unit-card__actions">
                <button className={`admin-action-btn ${dispatched.includes(unit.id) ? 'admin-action-btn--done' : ''}`} onClick={() => dispatch(unit.id)}>
                  {dispatched.includes(unit.id) ? <><CheckCircle2 size={14} /> Dispatched</> : <><Truck size={14} /> Dispatch Unit</>}
                </button>
                <button className="admin-action-btn admin-action-btn--outline"><Radio size={13} /> Contact</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PageFillerExtra type="responders" />
    </>
  );
}
