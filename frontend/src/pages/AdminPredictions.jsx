import { useState } from 'react';
import { Activity, AlertTriangle, BrainCircuit, RefreshCw, TrendingUp } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PageFillerExtra from '../components/PageFillerExtra';

const models = [
  { id: 'M-01', name: 'FloodRisk Predictor', type: 'Flood', region: 'Tamil Nadu', confidence: 91, risk: 'Critical', lastRun: '10 min ago', affectedPop: '2.1M' },
  { id: 'M-02', name: 'CycloneTracker v3', type: 'Cyclone', region: 'Kerala Coast', confidence: 87, risk: 'High', lastRun: '25 min ago', affectedPop: '1.3M' },
  { id: 'M-03', name: 'HeatStress Index', type: 'Heatwave', region: 'Telangana', confidence: 76, risk: 'Moderate', lastRun: '1 hr ago', affectedPop: '780K' },
  { id: 'M-04', name: 'LandslideWatch AI', type: 'Landslide', region: 'Western Ghats', confidence: 82, risk: 'High', lastRun: '45 min ago', affectedPop: '240K' },
  { id: 'M-05', name: 'DroughtScan Model', type: 'Drought', region: 'Rajasthan', confidence: 68, risk: 'Moderate', lastRun: '2 hrs ago', affectedPop: '1.1M' },
];

const filterOpts = ['All', 'Critical', 'High', 'Moderate'];

export default function AdminPredictions() {
  const [filter, setFilter] = useState('All');
  const [running, setRunning] = useState([]);

  const run = (id) => {
    setRunning(prev => [...prev, id]);
    setTimeout(() => setRunning(prev => prev.filter(x => x !== id)), 2500);
  };

  const filtered = filter === 'All' ? models : models.filter(m => m.risk === filter);
  const riskColor = (r) => r === 'Critical' ? '#c53c3c' : r === 'High' ? '#b45309' : '#0369a1';
  const riskBg = (r) => r === 'Critical' ? '#fff1ee' : r === 'High' ? '#fff7e6' : '#eff6ff';

  return (
    <>
      <PageHeader title="AI Hazard Predictions">
        <button className="refresh-button"><BrainCircuit size={15} /> Update Models</button>
      </PageHeader>

      {/* Hero */}
      <div className="admin-ops-hero">
        <img src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80" alt="AI weather prediction system" />
        <div className="admin-ops-hero__overlay">
          <small>MACHINE LEARNING ENGINE</small>
          <h2>Predictive hazard models for early warning.</h2>
          <p>AI-powered forecasts with confidence scoring, population impact estimates, and risk radius mapping.</p>
        </div>
      </div>

      {/* KPI Row */}
      <div className="admin-resource-summary">
        <div className="admin-res-stat"><BrainCircuit size={22} color="#7c3aed" /><div><strong>{models.length} Models</strong><span>Active ML pipelines</span></div></div>
        <div className="admin-res-stat"><AlertTriangle size={22} color="#c53c3c" /><div><strong>{models.filter(m => m.risk === 'Critical').length} Critical</strong><span>Immediate alerts</span></div></div>
        <div className="admin-res-stat"><Activity size={22} color="#176151" /><div><strong>85% Avg.</strong><span>Model confidence</span></div></div>
        <div className="admin-res-stat"><TrendingUp size={22} color="#0369a1" /><div><strong>5.5M</strong><span>Total at-risk population</span></div></div>
      </div>

      {/* Filter + Model Cards */}
      <section className="admin-section-block">
        <div className="admin-section-header">
          <div>
            <small className="admin-eyebrow">RISK MODELS</small>
            <h2>Active prediction pipelines</h2>
          </div>
          <div className="admin-radio-group">
            {filterOpts.map(opt => (
              <label key={opt} className={`admin-radio-label ${filter === opt ? 'active' : ''}`}>
                <input type="radio" name="pred-filter" value={opt} checked={filter === opt} onChange={() => setFilter(opt)} />
                {opt}
              </label>
            ))}
          </div>
        </div>

        <div className="admin-prediction-grid">
          {filtered.map(m => (
            <div key={m.id} className="admin-prediction-card">
              <div className="admin-prediction-card__head">
                <span className="admin-unit-id">{m.id}</span>
                <span style={{ padding: '.25rem .6rem', borderRadius: '99px', fontSize: '.65rem', fontWeight: 700, background: riskBg(m.risk), color: riskColor(m.risk) }}>{m.risk}</span>
              </div>
              <h4>{m.name}</h4>
              <p style={{ fontSize: '.78rem', color: '#617671', margin: '.25rem 0 .5rem' }}>{m.type} · {m.region}</p>

              {/* Confidence Bar */}
              <div style={{ marginBottom: '.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.7rem', color: '#617671', marginBottom: '.25rem' }}>
                  <span>Model Confidence</span><span><b>{m.confidence}%</b></span>
                </div>
                <div style={{ height: '6px', background: '#e8f2ee', borderRadius: '99px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${m.confidence}%`, background: riskColor(m.risk), borderRadius: '99px', transition: 'width .5s ease' }} />
                </div>
              </div>

              <p style={{ fontSize: '.72rem', color: '#617671' }}>Population at risk: <b>{m.affectedPop}</b> · Last run: {m.lastRun}</p>
              <div className="admin-unit-card__actions" style={{ marginTop: '.75rem' }}>
                <button className="admin-action-btn" onClick={() => run(m.id)} disabled={running.includes(m.id)}>
                  {running.includes(m.id) ? <><RefreshCw size={13} className="spin-icon" /> Running…</> : <><RefreshCw size={13} /> Re-run Model</>}
                </button>
                <button className="admin-action-btn admin-action-btn--outline"><TrendingUp size={13} /> View Map</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PageFillerExtra type="weather" />
    </>
  );
}
