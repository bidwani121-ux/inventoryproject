import React from 'react';

const container: React.CSSProperties = { padding: 20, fontFamily: 'Arial, sans-serif', maxWidth: 900, margin: '20px auto' };
const titleStyle: React.CSSProperties = { fontSize: 24, fontWeight: 700, marginBottom: 12 };
const boxStyle: React.CSSProperties = { background: '#0f172a', color: '#e6eef8', padding: 12, borderRadius: 6, maxHeight: 300, overflow: 'auto', fontFamily: 'monospace', fontSize: 13 };

const Logs: React.FC = () => {
  const logs = [
    '2026-06-16 10:00:01 - INFO - Starting sync',
    '2026-06-16 10:00:05 - INFO - Fetched 120 items',
    '2026-06-16 10:00:07 - WARN - 3 mismatches found',
    '2026-06-16 10:00:12 - ERROR - Failed to update item SKU-123'
  ];

  return (
    <div style={container}>
      <div style={titleStyle}>Logs</div>
      <div style={boxStyle}>
        {logs.map((l, i) => (
          <div key={i} style={{ marginBottom: 8 }}>{l}</div>
        ))}
      </div>
    </div>
  );
};

export default Logs;
