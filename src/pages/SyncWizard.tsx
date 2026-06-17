import React from 'react';
import DataTable from './dataTable';

const container: React.CSSProperties = { padding: 20, fontFamily: 'Arial, sans-serif', maxWidth: 900, margin: '20px auto' };
const titleStyle: React.CSSProperties = { fontSize: 24, fontWeight: 700, marginBottom: 12 };
const stepStyle: React.CSSProperties = { padding: 12, border: '1px solid #eef2f7', borderRadius: 8, marginBottom: 8, background: '#fff' };

const SyncWizard: React.FC = () => {
  const steps = [
    'Step 1: Choose Source',
    'Step 2: Run Preview',
    'Step 3: Review & Fix',
    'Step 4: Commit'
  ];

  return (
    <div style={container}>
      <div style={titleStyle}>Sync Wizard</div>
      <div>
        {steps.map((s, i) => (
          <div key={i} style={stepStyle}>
            <strong>{i + 1}.</strong> {s}
          </div>
        ))}
      </div>
      <DataTable />
    </div>
  );
};

export default SyncWizard;
