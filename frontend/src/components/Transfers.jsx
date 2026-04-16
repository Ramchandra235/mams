import { useState, useEffect } from 'react';
import api from '../api';

export default function Transfers() {
  const [assets, setAssets] = useState([]);
  const [formData, setFormData] = useState({
    assetId: '', toBase: '', quantity: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    api.get('/assets').then(res => setAssets(res.data.filter(a => !a.assignedTo)));
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/transfers', { ...formData, quantity: Number(formData.quantity) });
      setMessage({ type: 'success', text: 'Transfer successful!' });
      // Refresh assets to ensure we reflect deducted qty
      const res = await api.get('/assets');
      setAssets(res.data.filter(a => !a.assignedTo));
      setFormData({ assetId: '', toBase: '', quantity: '' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error occurred' });
    }
  };

  return (
    <div>
      <h1 className="title" style={{ marginBottom: '2rem' }}>Transfer Assets</h1>
      <div className="card" style={{ maxWidth: '600px' }}>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Select Asset</label>
            <select className="input-field" name="assetId" value={formData.assetId} onChange={handleChange} required>
              <option value="">-- Choose Asset --</option>
              {assets.map(a => (
                <option key={a._id} value={a._id}>
                  {a.assetName} ({a.base}) - Qty Available: {a.quantity}
                </option>
              ))}
            </select>
          </div>
          <div className="input-group">
            <label>Destination Base</label>
            <input type="text" className="input-field" name="toBase" value={formData.toBase} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label>Quantity</label>
            <input type="number" min="1" className="input-field" name="quantity" value={formData.quantity} onChange={handleChange} required />
          </div>
          {message.text && (
            <div className={message.type === 'error' ? 'error-text' : 'success-text'}>
              {message.text}
            </div>
          )}
          <button type="submit" className="btn" style={{ marginTop: '1rem' }}>Initiate Transfer</button>
        </form>
      </div>
    </div>
  );
}
