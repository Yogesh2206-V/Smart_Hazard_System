import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle, BarChart3, Bell, BrainCircuit, Building2, ChevronRight,
  ClipboardList, Megaphone, Shield, ShieldCheck, TrendingUp, Users, Zap
} from 'lucide-react';
import PageFillerExtra from '../components/PageFillerExtra';

const session = () => { try { return JSON.parse(sessionStorage.getItem('hazard_session') || 'null'); } catch { return null; } };

const quickCards = [
  { to: '/admin/control-center', icon: ShieldCheck, label: 'Control Center', desc: 'Manage accounts, incidents & activity log', color: '#176151', bg: '#edf9f4' },
  { to: '/admin/operations', icon: Zap, label: 'Operations', desc: 'Command dispatch & field unit telemetry', color: '#c2410c', bg: '#fff4ee' },
  { to: '/admin/resources', icon: Building2, label: 'Resources', desc: 'Emergency warehouse & logistics tracker', color: '#0369a1', bg: '#eff6ff' },
  { to: '/admin/predictions', icon: BrainCircuit, label: 'Predictions', desc: 'ML hazard models & risk radius forecasts', color: '#7c3aed', bg: '#f5f3ff' },
  { to: '/admin/broadcast', icon: Megaphone, label: 'Broadcast', desc: 'Mass alerts via SMS, push & radio relay', color: '#b45309', bg: '#fffbeb' },
  { to: '/admin/shelter-management', icon: Building2, label: 'Shelters', desc: 'Live occupancy & relief worker rosters', color: '#065f46', bg: '#ecfdf5' },
  { to: '/admin/duty-roster', icon: Users, label: 'Duty Roster', desc: 'Responder schedules & standby status', color: '#1d4ed8', bg: '#eff6ff' },
  { to: '/admin/reports', icon: ClipboardList, label: 'Reports', desc: 'Audit logs, benchmarks & compliance exports', color: '#6b21a8', bg: '#faf5ff' },
];

const liveAlerts = [
  { code: 'INC-2041', type: 'Flood', area: 'Chennai · TN', severity: 'Critical', time: '09:40 AM', status: 'Active' },
  { code: 'INC-2040', type: 'Cyclone', area: 'Kochi · KL', severity: 'High', time: '08:15 AM', status: 'Monitoring' },
  { code: 'INC-2039', type: 'Heatwave', area: 'Hyderabad · TS', severity: 'Moderate', time: 'Yesterday', status: 'Resolved' },
];

const metrics = [
  { label: 'Active Incidents', value: '12', tone: 'orange', icon: AlertTriangle },
  { label: 'Responders On-Field', value: '48', tone: 'blue', icon: Users },
  { label: 'Shelters Open', value: '7', tone: 'green', icon: Building2 },
  { label: 'Broadcasts Sent', value: '3', tone: 'red', icon: Bell },
];

export default function AdminDashboard() {
  const user = session()?.user;
  const [filter, setFilter] = useState('all');

  const filteredAlerts = liveAlerts.filter(a =>
    filter === 'all' || a.status.toLowerCase() === filter
  );

  return (
    <div className="admin-dash-page">
      {/* Hero Welcome Banner */}
      <div className="admin-hero">
        <div className="admin-hero__content">
          <span className="admin-hero__eyebrow"><span className="pulse-dot" /> ADMIN COMMAND CENTER</span>
          <h1>Welcome back, <em>{user?.name?.split(' ')[0] || 'Admin'}</em></h1>
          <p>Monitor live operations, manage resources, and coordinate field response from one place.</p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80"
          alt="Emergency operations command center"
          className="admin-hero__img"
        />
        <div className="admin-hero__shade" />
      </div>

      {/* Metric Strip */}
      <div className="admin-metric-strip">
        {metrics.map(({ label, value, tone, icon: Icon }) => (
          <div key={label} className={`admin-metric-card admin-metric--${tone}`}>
            <Icon size={20} />
            <div>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Navigation Cards */}
      <section className="admin-section-block">
        <div className="admin-section-header">
          <div>
            <small className="admin-eyebrow">COMMAND MODULES</small>
            <h2>Quick navigation</h2>
          </div>
        </div>
        <div className="admin-quick-grid">
          {quickCards.map(({ to, icon: Icon, label, desc, color, bg }) => (
            <Link key={to} to={to} className="admin-quick-card" style={{ '--card-color': color, '--card-bg': bg }}>
              <div className="admin-quick-card__icon" style={{ background: bg }}>
                <Icon size={22} style={{ color }} />
              </div>
              <div>
                <b>{label}</b>
                <p>{desc}</p>
              </div>
              <ChevronRight size={16} className="admin-quick-card__arrow" />
            </Link>
          ))}
        </div>
      </section>

      {/* Live Incident Feed */}
      <section className="admin-section-block">
        <div className="admin-section-header">
          <div>
            <small className="admin-eyebrow">TRIAGE FEED</small>
            <h2>Live incidents</h2>
          </div>
          {/* Radio filter */}
          <div className="admin-radio-group" role="radiogroup">
            {['all', 'active', 'monitoring', 'resolved'].map(opt => (
              <label key={opt} className={`admin-radio-label ${filter === opt ? 'active' : ''}`}>
                <input type="radio" name="incident-filter" value={opt} checked={filter === opt} onChange={() => setFilter(opt)} />
                {opt.charAt(0).toUpperCase() + opt.slice(1)}
              </label>
            ))}
          </div>
        </div>
        <div className="admin-incident-list">
          {filteredAlerts.length === 0 && <p className="admin-empty-note">No incidents match this filter.</p>}
          {filteredAlerts.map(inc => (
            <div key={inc.code} className={`admin-incident-row admin-incident--${inc.severity.toLowerCase()}`}>
              <div className="admin-incident-meta">
                <span className="admin-incident-code">{inc.code}</span>
                <span className="admin-incident-type">{inc.type}</span>
                <span className="admin-incident-area">{inc.area}</span>
              </div>
              <div className="admin-incident-right">
                <span className={`admin-sev-pill admin-sev--${inc.severity.toLowerCase()}`}>{inc.severity}</span>
                <small>{inc.time}</small>
                <span className={`admin-status-pill ${inc.status === 'Active' ? 'active' : inc.status === 'Resolved' ? 'resolved' : 'monitoring'}`}>{inc.status}</span>
                <Link to="/admin/control-center" className="admin-view-btn">View <ChevronRight size={13} /></Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Row */}
      <section className="admin-stats-row">
        <div className="admin-stat-card">
          <TrendingUp size={24} color="#176151" />
          <div>
            <strong>94%</strong>
            <span>Response rate this week</span>
          </div>
        </div>
        <div className="admin-stat-card">
          <Shield size={24} color="#0369a1" />
          <div>
            <strong>2.4 min</strong>
            <span>Avg. dispatch time</span>
          </div>
        </div>
        <div className="admin-stat-card">
          <BarChart3 size={24} color="#7c3aed" />
          <div>
            <strong>1,248</strong>
            <span>Citizens assisted</span>
          </div>
        </div>
        <div className="admin-stat-card">
          <Bell size={24} color="#b45309" />
          <div>
            <strong>99.8%</strong>
            <span>Broadcast delivery rate</span>
          </div>
        </div>
      </section>

      <PageFillerExtra type="responders" />
    </div>
  );
}
