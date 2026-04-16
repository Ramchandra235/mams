import { useState, useEffect } from 'react';
import api from '../api';

export default function Dashboard() {
  const [assets, setAssets] = useState([]);
  const [baseFilter, setBaseFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  const fetchAssets = async () => {
    try {
      const res = await api.get('/assets', {
        params: { base: baseFilter, type: typeFilter }
      });
      setAssets(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, [baseFilter, typeFilter]);

  const totalQuantity = assets.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div>
      <div className="header-flex">
        <h1 className="title">Assets Dashboard</h1>
      </div>
      
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div className="input-group" style={{ margin: 0, flex: 1, minWidth: '200px' }}>
            <label>Filter by Base</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="e.g. Alpha Base" 
              value={baseFilter} 
              onChange={e => setBaseFilter(e.target.value)} 
            />
          </div>
          <div className="input-group" style={{ margin: 0, flex: 1, minWidth: '200px' }}>
            <label>Filter by Type</label>
            <select className="input-field" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
              <option value="">All Types</option>
              <option value="vehicle">Vehicle</option>
              <option value="weapon">Weapon</option>
              <option value="ammo">Ammunition</option>
            </select>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card" style={{ flex: 1, borderLeft: '4px solid var(--primary-color)' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Total Tracked Assets</div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{totalQuantity}</div>
        </div>
        <div className="card" style={{ flex: 1, borderLeft: '4px solid var(--success)' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Asset Categories</div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{assets.length} unique references</div>
        </div>
      </div>

      <div className="grid-cards">
        {assets.map(asset => (
          <div className="card" key={asset._id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ margin: 0 }}>{asset.assetName}</h3>
              <span style={{ 
                padding: '0.25rem 0.5rem', 
                backgroundColor: 'var(--bg-dark)', 
                borderRadius: '4px', 
                fontSize: '0.75rem',
                textTransform: 'capitalize'
              }}>{asset.type}</span>
            </div>
            <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              <strong>Base:</strong> {asset.base}
            </div>
            <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              <strong>Quantity:</strong> <span style={{ color: 'var(--text-main)', fontWeight: 'bold' }}>{asset.quantity}</span>
            </div>
            {asset.assignedTo && (
              <div style={{ color: 'var(--success)', fontSize: '0.875rem' }}>
                Assigned to: {asset.assignedTo}
              </div>
            )}
          </div>
        ))}
        {assets.length === 0 && <div style={{ color: 'var(--text-muted)' }}>No assets found matching criteria.</div>}
      </div>
    </div>
  );
}
