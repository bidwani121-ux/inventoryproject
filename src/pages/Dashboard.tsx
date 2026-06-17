import React, { useState } from 'react';

const containerStyle: React.CSSProperties = {
  padding: 20,
  fontFamily: 'Arial, sans-serif',
  maxWidth: 900,
  margin: '20px auto'
};

const headerStyle: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 };
const titleStyle: React.CSSProperties = { fontSize: 24, fontWeight: 700 };
const statusStyle: React.CSSProperties = { color: '#10b981', fontWeight: 600 };
const buttonStyle: React.CSSProperties = { padding: '8px 12px', borderRadius: 6, border: '1px solid #e5e7eb', background: '#2563eb', color: '#fff', cursor: 'pointer' };
const listStyle: React.CSSProperties = { marginTop: 12, padding: 0, listStyle: 'none' };
const listItemStyle: React.CSSProperties = { padding: '10px 12px', background: '#fff', border: '1px solid #eef2f7', borderRadius: 6, marginBottom: 8 };

const Dashboard: React.FC = () => {
  const [runs, setRuns] = useState<Array<{id:number, label:string, status:string}>>([
    { id: 1, label: 'Run #1', status: 'Completed' },
    { id: 2, label: 'Run #2', status: 'Completed' },
    { id: 3, label: 'Run #3', status: 'Failed' }
  ]);

  const addRun = () => {
    const nextId = runs.length + 1;
    const newRun = { id: nextId, label: `Run #${nextId}`, status: 'Queued' };
    // Append new runs so they appear after existing runs (below Run #3)
    setRuns([...runs, newRun]);
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <div>
          <div style={titleStyle}>Dashboard</div>
          <div style={{ color: '#6b7280', marginTop: 4 }}>Connection status: <span style={statusStyle}>Connected</span></div>
        </div>
        <div>
          <button style={buttonStyle} onClick={addRun}>New Sync</button>
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: 8 }}>Recent runs</h3>
        <ul style={listStyle}>
          {runs.map(r => (
            <li key={r.id} style={listItemStyle}>
              <strong>{r.label}</strong> — {r.status}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;