import { useState } from 'react';
import { AlertTriangle, Box, CheckCircle2, Package, RefreshCw, Truck } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PageFillerExtra from '../components/PageFillerExtra';

const inventory = [
  { id: 'W-001', name: 'Bottled Water (1L)', category: 'Water', stock: 12400, unit: 'Bottles', status: 'Adequate', location: 'Warehouse A' },
  { id: 'W-002', name: 'Emergency Cots', category: 'Shelter', stock: 320, unit: 'Units', status: 'Low', location: 'Warehouse B' },
  { id: 'W-003', name: 'First Aid Kits', category: 'Medical', stock: 780, unit: 'Kits', status: 'Adequate', location: 'Warehouse A' },
  { id: 'W-004', name: 'Portable Generators', category: 'Power', stock: 18, unit: 'Units', status: 'Critical', location: 'Warehouse C' },
  { id: 'W-005', name: 'Food Ration Packs', category: 'Food', stock: 5200, unit: 'Packs', status: 'Adequate', location: 'Warehouse B' },
  { id: 'W-006', name: 'Blankets', category: 'Shelter', stock: 1100, unit: 'Units', status: 'Adequate', location: 'Warehouse A' },
  { id: 'W-007', name: 'Sanitation Kits', category: 'Sanitation', stock: 95, unit: 'Kits', status: 'Low', location: 'Warehouse C' },
  { id: 'W-008', name: 'Communication Radios', category: 'Comms', stock: 34, unit: 'Units', status: 'Adequate', location: 'Warehouse B' },
];

const categories = ['All', 'Water', 'Shelter', 'Medical', 'Power', 'Food', 'Sanitation', 'Comms'];

export default function AdminResources() {
  const [category, setCategory] = useState('All');
  const [requested, setRequested] = useState([]);
  const [viewMode, setViewMode] = useState('grid');

  const toggle = (id) => setRequested(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const filtered = category === 'All' ? inventory : inventory.filter(i => i.category === category);

  const statusColor = (s) => s === 'Critical' ? '#c53c3c' : s === 'Low' ? '#b45309' : '#176151';
  const statusBg = (s) => s === 'Critical' ? '#fff1ee' : s === 'Low' ? '#fff7e6' : '#edf9f4';

  return (
    <>
      <PageHeader title="Resource & Logistics Manager">
        <button className="refresh-button"><RefreshCw size={15} /> Sync Warehouse</button>
      </PageHeader>

      {/* Hero */}
      <div className="admin-ops-hero">
        <img src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80" alt="Emergency supply warehouse" />
        <div className="admin-ops-hero__overlay">
          <small>EMERGENCY LOGISTICS</small>
          <h2>Track, approve, and dispatch critical supplies.</h2>
          <p>Real-time inventory across all emergency warehouses. Flag low-stock items for immediate restocking.</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="admin-resource-summary">
        <div className="admin-res-stat"><Package size={22} color="#176151" /><div><strong>3 Warehouses</strong><span>Active depots</span></div></div>
        <div className="admin-res-stat"><AlertTriangle size={22} color="#c53c3c" /><div><strong>{inventory.filter(i => i.status === 'Critical').length} Critical</strong><span>Needs urgent restock</span></div></div>
        <div className="admin-res-stat"><Box size={22} color="#b45309" /><div><strong>{inventory.filter(i => i.status === 'Low').length} Low Stock</strong><span>Reorder recommended</span></div></div>
        <div className="admin-res-stat"><Truck size={22} color="#0369a1" /><div><strong>{requested.length} Requested</strong><span>Awaiting dispatch</span></div></div>
      </div>

      {/* Filters + View Toggle */}
      <section className="admin-section-block">
        <div className="admin-section-header">
          <div>
            <small className="admin-eyebrow">INVENTORY</small>
            <h2>Warehouse stock levels</h2>
          </div>
          <div style={{ display: 'flex', gap: '.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="admin-radio-group">
              {['grid', 'table'].map(v => (
                <label key={v} className={`admin-radio-label ${viewMode === v ? 'active' : ''}`}>
                  <input type="radio" name="viewMode" value={v} checked={viewMode === v} onChange={() => setViewMode(v)} />
                  {v.charAt(0).toUpperCase() + v.slice(1)}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="admin-cat-filter">
          {categories.map(cat => (
            <button key={cat} className={`admin-cat-btn ${category === cat ? 'active' : ''}`} onClick={() => setCategory(cat)}>{cat}</button>
          ))}
        </div>

        {/* Grid View */}
        {viewMode === 'grid' && (
          <div className="admin-resource-grid">
            {filtered.map(item => (
              <div key={item.id} className={`admin-resource-card ${requested.includes(item.id) ? 'admin-resource-card--requested' : ''}`}>
                <div className="admin-resource-card__head">
                  <span className="admin-unit-id">{item.id}</span>
                  <span style={{ padding: '.25rem .6rem', borderRadius: '99px', fontSize: '.65rem', fontWeight: 700, background: statusBg(item.status), color: statusColor(item.status) }}>{item.status}</span>
                </div>
                <h4>{item.name}</h4>
                <p style={{ fontSize: '.78rem', color: '#617671', margin: '.25rem 0 .5rem' }}>{item.location} · {item.category}</p>
                <strong style={{ fontSize: '1.4rem', fontFamily: 'Playfair Display', color: '#16313a' }}>{item.stock.toLocaleString()}</strong>
                <span style={{ fontSize: '.7rem', color: '#71817e' }}> {item.unit} in stock</span>
                <div className="admin-unit-card__actions" style={{ marginTop: '.75rem' }}>
                  <button className={`admin-action-btn ${requested.includes(item.id) ? 'admin-action-btn--done' : ''}`} onClick={() => toggle(item.id)}>
                    {requested.includes(item.id) ? <><CheckCircle2 size={13} /> Requested</> : <><Truck size={13} /> Request Restock</>}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Table View */}
        {viewMode === 'table' && (
          <div className="table-scroll" style={{ marginTop: '1rem', borderRadius: '10px', border: '1px solid #e1ece7', overflow: 'hidden' }}>
            <table>
              <thead>
                <tr><th>ID</th><th>Item</th><th>Category</th><th>Stock</th><th>Unit</th><th>Location</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {filtered.map(item => (
                  <tr key={item.id}>
                    <td>{item.id}</td><td><b>{item.name}</b></td><td>{item.category}</td>
                    <td><b>{item.stock.toLocaleString()}</b></td><td>{item.unit}</td><td>{item.location}</td>
                    <td><span style={{ padding: '.2rem .55rem', borderRadius: '99px', fontSize: '.65rem', fontWeight: 700, background: statusBg(item.status), color: statusColor(item.status) }}>{item.status}</span></td>
                    <td><button className={`admin-action-btn ${requested.includes(item.id) ? 'admin-action-btn--done' : ''}`} style={{ fontSize: '.68rem', padding: '.35rem .65rem' }} onClick={() => toggle(item.id)}>{requested.includes(item.id) ? 'Requested' : 'Request'}</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <PageFillerExtra type="shelters" />
    </>
  );
}
