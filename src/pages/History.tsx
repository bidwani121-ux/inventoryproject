import React from 'react';

const container: React.CSSProperties = { padding: 20, fontFamily: 'Arial, sans-serif', maxWidth: 900, margin: '20px auto' };
const titleStyle: React.CSSProperties = { fontSize: 24, fontWeight: 700, marginBottom: 12 };
const itemStyle: React.CSSProperties = { padding: 10, border: '1px solid #eef2f7', borderRadius: 6, marginBottom: 8, background: '#fff' };

const History: React.FC = () => {
  const runs = [
    { id: 1, label: 'Run #1', status: 'Completed' },
    { id: 2, label: 'Run #2', status: 'Completed' },
    { id: 3, label: 'Run #3', status: 'Failed' },
  ];

  return (
    <div style={container}>
      <div style={titleStyle}>History</div>
      <div>
        {runs.map(r => (
          <div key={r.id} style={itemStyle}>
            <strong>{r.label}</strong> - {r.status}
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
