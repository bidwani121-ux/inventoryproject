import React, { useState } from 'react';

const container: React.CSSProperties = { padding: 20, fontFamily: 'Arial, sans-serif', maxWidth: 900, margin: '20px auto' };
const titleStyle: React.CSSProperties = { fontSize: 24, fontWeight: 700, marginBottom: 12 };
const formRow: React.CSSProperties = { marginBottom: 12 };
const labelStyle: React.CSSProperties = { display: 'block', marginBottom: 6, fontSize: 14 };
const inputStyle: React.CSSProperties = { padding: 8, borderRadius: 6, border: '1px solid #e6eef8', width: '100%' };
const buttonStyle: React.CSSProperties = { padding: '8px 12px', borderRadius: 6, border: '1px solid #e5e7eb', background: '#2563eb', color: '#fff', cursor: 'pointer' };

const Settings: React.FC = () => {
  const [apiKey, setApiKey] = useState('');
  const [threshold, setThreshold] = useState<number>(10);

  const save = () => {
    // In a real app you'd persist these settings
    console.log('Saving', { apiKey, threshold });
    alert('Settings saved');
  };

  return (
    <div style={container}>
      <div style={titleStyle}>Settings</div>
      <div style={formRow}>
        <label style={labelStyle}>API Key</label>
        <input style={inputStyle} value={apiKey} onChange={e => setApiKey(e.target.value)} placeholder="Enter API key" />
      </div>
      <div style={formRow}>
        <label style={labelStyle}>Threshold</label>
        <input style={inputStyle} type="number" value={threshold} onChange={e => setThreshold(Number(e.target.value))} />
      </div>
      <div>
        <button style={buttonStyle} onClick={save}>Save</button>
      </div>
    </div>
  );
};

export default Settings;
