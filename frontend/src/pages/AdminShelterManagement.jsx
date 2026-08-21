import { useState } from 'react';
import { Building2, CheckCircle2, RefreshCw, Users } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PageFillerExtra from '../components/PageFillerExtra';

const shelters = [
  { id: 'SH-01', name: 'Gandhi Bhavan Relief Camp', area: 'Adyar, Chennai', capacity: 500, occupied: 482, status: 'Full', water: 'OK', power: 'OK', medical: 'OK' },
  { id: 'SH-02', name: 'Marina Community Center', area: 'Marina, Chennai', capacity: 300, occupied: 178, status: 'Open', water: 'OK', power: 'Low', medical: 'OK' },
  { id: 'SH-03', name: 'Velachery Sports Complex', area: 'Velachery', capacity: 800, occupied: 623, status: 'Open', water: 'Low', power: 'OK', medical: 'Low' },
  { id: 'SH-04', name: 'Tambaram School Annex', area: 'Tambaram', capacity: 200, occupied: 200, status: 'Full', water: 'OK', power: 'OK', medical: 'OK' },
  { id: 'SH-05', name: 'Kochi Govt. Shelter Block', area: 'Ernakulam, Kochi', capacity: 400, occupied: 210, status: 'Open', water: 'OK', power: 'OK', medical: 'OK' },
];

const workers = [
  { id: 'RW-01', name: 'Dr. Priya Menon', role: 'Medical Officer', shelter: 'SH-01', status: 'On Duty' },
  { id: 'RW-02', name: 'Sgt. Arjun Nair', role: 'Security Lead', shelter: 'SH-02', status: 'On Duty' },
  { id: 'RW-03', name: 'Ms. Lakshmi Rao', role: 'Relief Coordinator', shelter: 'SH-03', status: 'Break' },
  { id: 'RW-04', name: 'Mr. Suresh Kumar', role: 'Logistics Head', shelter: 'SH-04', status: 'On Duty' },
];

export default function AdminShelterManagement() {
  const [filterStatus, setFilterStatus] = useState('All');
  const [checked, setChecked] = useState([]);

  const toggle = (id) => setChecked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const filtered = filterStatus === 'All' ? shelters : shelters.filter(s => s.status === filterStatus);

  const pct = (occ, cap) => Math.round((occ / cap) * 100);
  const pctColor = (p) => p >= 95 ? '#c53c3c' : p >= 75 ? '#b45309' : '#176151';

  const utilStatus = (v) => (
    <span style={{ padding: '.15rem .45rem', borderRadius: '99px', fontSize: '.62rem', fontWeight: 700, background: v === 'Low' ? '#fff7e6' : '#edf9f4', color: v === 'Low' ? '#b45309' : '#176151' }}>{v}</span>
  );

  return (
    <>
      <PageHeader title="Shelter Management Hub">
        <button className="refresh-button"><RefreshCw size={15} /> Sync Shelter Data</button>
      </PageHeader>

      {/* Hero */}
      <div className="admin-ops-hero">
        <img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80" alt="Emergency shelter relief camp" />
        <div className="admin-ops-hero__overlay">
          <small>LIVE OCCUPANCY TRACKING</small>
          <h2>Monitor all active relief shelters.</h2>
          <p>Track capacity, utility status, and relief worker assignments across all open relief camps.</p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="admin-resource-summary">
        <div className="admin-res-stat"><Building2 size={22} color="#176151" /><div><strong>{shelters.length} Shelters</strong><span>Active camps</span></div></div>
        <div className="admin-res-stat"><Users size={22} color="#0369a1" /><div><strong>{shelters.reduce((a, s) => a + s.occupied, 0).toLocaleString()}</strong><span>Citizens sheltered</span></div></div>
        <div className="admin-res-stat"><CheckCircle2 size={22} color="#176151" /><div><strong>{shelters.filter(s => s.status === 'Open').length} Open</strong><span>Accepting evacuees</span></div></div>
        <div className="admin-res-stat"><Users size={22} color="#7c3aed" /><div><strong>{workers.length}</strong><span>Relief workers assigned</span></div></div>
      </div>

      {/* Shelter Cards */}
      <section className="admin-section-block">
        <div className="admin-section-header">
          <div><small className="admin-eyebrow">RELIEF CAMPS</small><h2>Shelter occupancy</h2></div>
          <div className="admin-radio-group">
            {['All', 'Open', 'Full'].map(opt => (
              <label key={opt} className={`admin-radio-label ${filterStatus === opt ? 'active' : ''}`}>
                <input type="radio" name="shelter-status" value={opt} checked={filterStatus === opt} onChange={() => setFilterStatus(opt)} /> {opt}
              </label>
            ))}
          </div>
        </div>

        <div className="admin-shelter-grid">
          {filtered.map(sh => {
            const p = pct(sh.occupied, sh.capacity);
            return (
              <div key={sh.id} className="admin-shelter-card">
                <div className="admin-resource-card__head">
                  <span className="admin-unit-id">{sh.id}</span>
                  <span style={{ padding: '.25rem .6rem', borderRadius: '99px', fontSize: '.65rem', fontWeight: 700, background: sh.status === 'Full' ? '#fff1ee' : '#edf9f4', color: sh.status === 'Full' ? '#c53c3c' : '#176151' }}>{sh.status}</span>
                </div>
                <h4>{sh.name}</h4>
                <p style={{ fontSize: '.78rem', color: '#617671', margin: '.25rem 0 .75rem' }}>{sh.area}</p>

                {/* Occupancy bar */}
                <div style={{ marginBottom: '.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.7rem', color: '#617671', marginBottom: '.25rem' }}>
                    <span>Occupancy</span><span style={{ color: pctColor(p), fontWeight: 700 }}>{sh.occupied} / {sh.capacity} ({p}%)</span>
                  </div>
                  <div style={{ height: '7px', background: '#e8f2ee', borderRadius: '99px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${p}%`, background: pctColor(p), borderRadius: '99px', transition: 'width .5s ease' }} />
                  </div>
                </div>

                {/* Utility status */}
                <div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap', fontSize: '.7rem', marginBottom: '.75rem' }}>
                  <span>Water: {utilStatus(sh.water)}</span>
                  <span>Power: {utilStatus(sh.power)}</span>
                  <span>Medical: {utilStatus(sh.medical)}</span>
                </div>

                <div className="admin-unit-card__actions">
                  <button className={`admin-action-btn ${checked.includes(sh.id) ? 'admin-action-btn--done' : ''}`} onClick={() => toggle(sh.id)}>
                    {checked.includes(sh.id) ? <><CheckCircle2 size={13} /> Verified</> : 'Mark Verified'}
                  </button>
                  <button className="admin-action-btn admin-action-btn--outline">Send Supplies</button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Relief Worker Table */}
      <section className="admin-section-block">
        <div className="admin-section-header">
          <div><small className="admin-eyebrow">STAFF</small><h2>Assigned relief workers</h2></div>
        </div>
        <div className="table-scroll" style={{ borderRadius: '10px', border: '1px solid #e1ece7', overflow: 'hidden' }}>
          <table>
            <thead><tr><th>ID</th><th>Name</th><th>Role</th><th>Shelter</th><th>Status</th></tr></thead>
            <tbody>
              {workers.map(w => (
                <tr key={w.id}>
                  <td>{w.id}</td>
                  <td><b>{w.name}</b></td>
                  <td>{w.role}</td>
                  <td>{w.shelter}</td>
                  <td><span className={`admin-status-pill ${w.status === 'On Duty' ? 'active' : 'monitoring'}`}>{w.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <PageFillerExtra type="shelters" />
    </>
  );
}
