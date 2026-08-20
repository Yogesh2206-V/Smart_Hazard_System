import { useState } from 'react';
import { BarChart3, CheckCircle2, ClipboardList, Download, FileText, RefreshCw } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PageFillerExtra from '../components/PageFillerExtra';

const reports = [
  { id: 'RPT-0041', title: 'Flood Response Summary – Chennai', type: 'Incident', period: 'Aug 2025', status: 'Final', size: '2.4 MB', created: '17 Aug 2025' },
  { id: 'RPT-0040', title: 'Q2 Compliance Audit Log', type: 'Compliance', period: 'Apr–Jun 2025', status: 'Final', size: '1.8 MB', created: '10 Jul 2025' },
  { id: 'RPT-0039', title: 'Resource Utilisation Report', type: 'Logistics', period: 'Jul 2025', status: 'Draft', size: '0.9 MB', created: '02 Aug 2025' },
  { id: 'RPT-0038', title: 'Responder Performance Benchmarks', type: 'HR', period: 'H1 2025', status: 'Final', size: '3.1 MB', created: '01 Jul 2025' },
  { id: 'RPT-0037', title: 'Shelter Occupancy Analytics', type: 'Operations', period: 'Jul 2025', status: 'Draft', size: '1.2 MB', created: '05 Aug 2025' },
  { id: 'RPT-0036', title: 'Broadcast Delivery Audit', type: 'Compliance', period: 'Jul 2025', status: 'Final', size: '0.6 MB', created: '01 Aug 2025' },
];

const typeOpts = ['All', 'Incident', 'Compliance', 'Logistics', 'HR', 'Operations'];
const statusOpts = ['All', 'Final', 'Draft'];

export default function AdminReports() {
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [downloaded, setDownloaded] = useState([]);

  const dl = (id) => setDownloaded(prev => prev.includes(id) ? prev : [...prev, id]);
  const filtered = reports.filter(r =>
    (typeFilter === 'All' || r.type === typeFilter) &&
    (statusFilter === 'All' || r.status === statusFilter)
  );

  return (
    <>
      <PageHeader title="Reports & Compliance">
        <button className="refresh-button"><RefreshCw size={15} /> Refresh Reports</button>
      </PageHeader>

      {/* Hero */}
      <div className="admin-ops-hero">
        <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80" alt="Emergency operations reports and analytics" />
        <div className="admin-ops-hero__overlay">
          <small>AUDIT & ANALYTICS</small>
          <h2>Comprehensive reports and compliance exports.</h2>
          <p>Access incident summaries, performance benchmarks, resource audits, and export compliance documents.</p>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="admin-resource-summary">
        <div className="admin-res-stat"><ClipboardList size={22} color="#176151" /><div><strong>{reports.length}</strong><span>Total reports</span></div></div>
        <div className="admin-res-stat"><FileText size={22} color="#0369a1" /><div><strong>{reports.filter(r => r.status === 'Final').length}</strong><span>Final reports</span></div></div>
        <div className="admin-res-stat"><BarChart3 size={22} color="#7c3aed" /><div><strong>{reports.filter(r => r.status === 'Draft').length}</strong><span>Draft pending review</span></div></div>
        <div className="admin-res-stat"><Download size={22} color="#b45309" /><div><strong>{downloaded.length}</strong><span>Downloads this session</span></div></div>
      </div>

      {/* Filters + List */}
      <section className="admin-section-block">
        <div className="admin-section-header">
          <div><small className="admin-eyebrow">DOCUMENTS</small><h2>Available reports</h2></div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <div>
            <small style={{ fontSize: '.65rem', fontWeight: 700, color: '#617671', textTransform: 'uppercase', display: 'block', marginBottom: '.3rem' }}>Type</small>
            <div className="admin-radio-group" style={{ flexWrap: 'wrap' }}>
              {typeOpts.map(t => (
                <label key={t} className={`admin-radio-label ${typeFilter === t ? 'active' : ''}`}>
                  <input type="radio" name="typeFilter" value={t} checked={typeFilter === t} onChange={() => setTypeFilter(t)} /> {t}
                </label>
              ))}
            </div>
          </div>
          <div>
            <small style={{ fontSize: '.65rem', fontWeight: 700, color: '#617671', textTransform: 'uppercase', display: 'block', marginBottom: '.3rem' }}>Status</small>
            <div className="admin-radio-group">
              {statusOpts.map(s => (
                <label key={s} className={`admin-radio-label ${statusFilter === s ? 'active' : ''}`}>
                  <input type="radio" name="statusFilter" value={s} checked={statusFilter === s} onChange={() => setStatusFilter(s)} /> {s}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="admin-reports-list">
          {filtered.length === 0 && <p className="admin-empty-note">No reports match selected filters.</p>}
          {filtered.map(r => (
            <div key={r.id} className="admin-report-row">
              <div className="admin-report-icon"><FileText size={20} color="#176151" /></div>
              <div className="admin-report-meta">
                <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', flexWrap: 'wrap' }}>
                  <span className="admin-incident-code">{r.id}</span>
                  <span style={{ padding: '.2rem .55rem', borderRadius: '99px', fontSize: '.62rem', fontWeight: 700, background: r.status === 'Final' ? '#edf9f4' : '#fff7e6', color: r.status === 'Final' ? '#176151' : '#b45309' }}>{r.status}</span>
                  <span style={{ padding: '.2rem .55rem', borderRadius: '99px', fontSize: '.62rem', background: '#f0f4f8', color: '#617671' }}>{r.type}</span>
                </div>
                <b style={{ display: 'block', marginTop: '.25rem', fontSize: '.9rem', color: '#16313a' }}>{r.title}</b>
                <small style={{ color: '#617671' }}>Period: {r.period} · Created: {r.created} · Size: {r.size}</small>
              </div>
              <div className="admin-report-actions">
                <button className={`admin-action-btn ${downloaded.includes(r.id) ? 'admin-action-btn--done' : ''}`} onClick={() => dl(r.id)}>
                  {downloaded.includes(r.id) ? <><CheckCircle2 size={13} /> Downloaded</> : <><Download size={13} /> Download</>}
                </button>
                <button className="admin-action-btn admin-action-btn--outline"><FileText size={13} /> Preview</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PageFillerExtra type="alerts" />
    </>
  );
}
