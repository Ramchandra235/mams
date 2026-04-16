import { useState } from 'react';
import api from '../api';

export default function Purchases() {
  const [formData, setFormData] = useState({
    assetName: '', type: 'vehicle', quantity: '', base: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/purchases', { ...formData, quantity: Number(formData.quantity) });
      setMessage({ type: 'success', text: 'Purchase/Addition successful!' });
      setFormData({ assetName: '', type: 'vehicle', quantity: '', base: '' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error occurred' });
    }
  };

  return (
    <div>
      <h1 className="title" style={{ marginBottom: '2rem' }}>Add / Purchase Assets</h1>
      <div className="card" style={{ maxWidth: '600px' }}>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Asset Name</label>
            <input type="text" className="input-field" name="assetName" value={formData.assetName} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label>Asset Type</label>
            <select className="input-field" name="type" value={formData.type} onChange={handleChange} required>
              <option value="vehicle">Vehicle</option>
              <option value="weapon">Weapon</option>
              <option value="ammo">Ammunition</option>
            </select>
          </div>
          <div className="input-group">
            <label>Quantity</label>
            <input type="number" min="1" className="input-field" name="quantity" value={formData.quantity} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label>Military Base</label>
            <input type="text" className="input-field" name="base" placeholder="e.g. Fort Alpha" value={formData.base} onChange={handleChange} required />
          </div>
          {message.text && (
            <div className={message.type === 'error' ? 'error-text' : 'success-text'}>
              {message.text}
            </div>
          )}
          <button type="submit" className="btn" style={{ marginTop: '1rem' }}>Log Purchase</button>
        </form>
      </div>
    </div>
  );
}
