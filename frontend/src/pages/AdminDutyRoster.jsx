import { useState } from 'react';
import { CalendarDays, CheckCircle2, RefreshCw, UserCheck, Users } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PageFillerExtra from '../components/PageFillerExtra';

const roster = [
  { id: 'DR-01', name: 'Cpt. Vikram Nair', unit: 'Alpha Response', shift: 'Day 06:00–18:00', date: 'Today', role: 'Field Commander', status: 'On Duty' },
  { id: 'DR-02', name: 'Dr. Ananya Pillai', unit: 'Bravo Medical', shift: 'Day 06:00–18:00', date: 'Today', role: 'Medical Officer', status: 'On Duty' },
  { id: 'DR-03', name: 'Sgt. Rajan Murugan', unit: 'Charlie Logistics', shift: 'Night 18:00–06:00', date: 'Today', role: 'Logistics Head', status: 'Standby' },
  { id: 'DR-04', name: 'Ms. Nithya Krishnan', unit: 'Delta Rescue', shift: 'Day 06:00–18:00', date: 'Today', role: 'Rescue Specialist', status: 'On Duty' },
  { id: 'DR-05', name: 'Mr. Aditya Sharma', unit: 'Echo Air Support', shift: 'Night 18:00–06:00', date: 'Today', role: 'Pilot', status: 'Off Duty' },
  { id: 'DR-06', name: 'Cpl. Deepa Rao', unit: 'Alpha Response', shift: 'Day 06:00–18:00', date: 'Tomorrow', role: 'Field Responder', status: 'Scheduled' },
  { id: 'DR-07', name: 'Mr. Karan Mehta', unit: 'Bravo Medical', shift: 'Night 18:00–06:00', date: 'Tomorrow', role: 'Paramedic', status: 'Scheduled' },
];

const shiftOpts = ['All', 'Day', 'Night'];
const dateOpts = ['All', 'Today', 'Tomorrow'];
const statusOpts = ['All', 'On Duty', 'Standby', 'Off Duty', 'Scheduled'];

export default function AdminDutyRoster() {
  const [shift, setShift] = useState('All');
  const [date, setDate] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [confirmed, setConfirmed] = useState([]);

  const confirm = (id) => setConfirmed(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const filtered = roster.filter(r =>
    (shift === 'All' || r.shift.startsWith(shift)) &&
    (date === 'All' || r.date === date) &&
    (statusFilter === 'All' || r.status === statusFilter)
  );

  const statusClass = (s) => s === 'On Duty' ? 'active' : s === 'Off Duty' ? 'resolved' : 'monitoring';

  return (
    <>
      <PageHeader title="Duty Roster & Schedules">
        <button className="refresh-button"><RefreshCw size={15} /> Refresh Roster</button>
      </PageHeader>

      {/* Hero */}
      <div className="admin-ops-hero">
        <img src="https://images.unsplash.com/photo-1604762511891-e1ad5e41b5a9?auto=format&fit=crop&w=1200&q=80" alt="Emergency response team briefing" />
        <div className="admin-ops-hero__overlay">
          <small>PERSONNEL MANAGEMENT</small>
          <h2>Manage responder schedules and shifts.</h2>
          <p>Track on-duty status, shift assignments, and confirm daily attendance across all field units.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="admin-resource-summary">
        <div className="admin-res-stat"><Users size={22} color="#176151" /><div><strong>{roster.length}</strong><span>Total personnel</span></div></div>
        <div className="admin-res-stat"><UserCheck size={22} color="#0369a1" /><div><strong>{roster.filter(r => r.status === 'On Duty').length}</strong><span>On duty now</span></div></div>
        <div className="admin-res-stat"><CalendarDays size={22} color="#7c3aed" /><div><strong>{roster.filter(r => r.date === 'Today').length}</strong><span>Today's shifts</span></div></div>
        <div className="admin-res-stat"><CheckCircle2 size={22} color="#b45309" /><div><strong>{confirmed.length}</strong><span>Confirmed today</span></div></div>
      </div>

      {/* Filters + Table */}
      <section className="admin-section-block">
        <div className="admin-section-header">
          <div><small className="admin-eyebrow">SCHEDULES</small><h2>Duty assignment table</h2></div>
        </div>

        {/* Filter Row */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <div>
            <small style={{ fontSize: '.65rem', fontWeight: 700, color: '#617671', textTransform: 'uppercase', display: 'block', marginBottom: '.3rem' }}>Shift</small>
            <div className="admin-radio-group">
              {shiftOpts.map(s => (
                <label key={s} className={`admin-radio-label ${shift === s ? 'active' : ''}`}>
                  <input type="radio" name="shift" value={s} checked={shift === s} onChange={() => setShift(s)} /> {s}
                </label>
              ))}
            </div>
          </div>
          <div>
            <small style={{ fontSize: '.65rem', fontWeight: 700, color: '#617671', textTransform: 'uppercase', display: 'block', marginBottom: '.3rem' }}>Date</small>
            <div className="admin-radio-group">
              {dateOpts.map(d => (
                <label key={d} className={`admin-radio-label ${date === d ? 'active' : ''}`}>
                  <input type="radio" name="date" value={d} checked={date === d} onChange={() => setDate(d)} /> {d}
                </label>
              ))}
            </div>
          </div>
          <div>
            <small style={{ fontSize: '.65rem', fontWeight: 700, color: '#617671', textTransform: 'uppercase', display: 'block', marginBottom: '.3rem' }}>Status</small>
            <div className="admin-radio-group" style={{ flexWrap: 'wrap' }}>
              {statusOpts.map(s => (
                <label key={s} className={`admin-radio-label ${statusFilter === s ? 'active' : ''}`}>
                  <input type="radio" name="statusFilter" value={s} checked={statusFilter === s} onChange={() => setStatusFilter(s)} /> {s}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="table-scroll" style={{ borderRadius: '10px', border: '1px solid #e1ece7', overflow: 'hidden' }}>
          <table>
            <thead><tr><th>ID</th><th>Name</th><th>Role</th><th>Unit</th><th>Shift</th><th>Date</th><th>Status</th><th>Confirm</th></tr></thead>
            <tbody>
              {filtered.length === 0 && <tr><td colSpan={8} style={{ textAlign: 'center', color: '#617671', padding: '1.5rem' }}>No records match the selected filters.</td></tr>}
              {filtered.map(r => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td><b>{r.name}</b></td>
                  <td>{r.role}</td>
                  <td>{r.unit}</td>
                  <td style={{ fontSize: '.78rem' }}>{r.shift}</td>
                  <td><span className={`admin-status-pill ${r.date === 'Today' ? 'active' : 'monitoring'}`}>{r.date}</span></td>
                  <td><span className={`admin-status-pill ${statusClass(r.status)}`}>{r.status}</span></td>
                  <td>
                    <button className={`admin-action-btn ${confirmed.includes(r.id) ? 'admin-action-btn--done' : ''}`} style={{ fontSize: '.68rem', padding: '.35rem .65rem' }} onClick={() => confirm(r.id)}>
                      {confirmed.includes(r.id) ? <><CheckCircle2 size={12} /> Confirmed</> : 'Confirm'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <PageFillerExtra type="responders" />
    </>
  );
}
