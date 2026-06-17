import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';
import SyncWizard from './pages/SyncWizard';
import History from './pages/History';
import Logs from './pages/Logs';
import Settings from './pages/Settings';

import DataTable from "./pages/DataTable";
const sidebarWidth = 220;

const App: React.FC = () => {
  const layoutStyle: React.CSSProperties = {
    display: 'flex',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif',
  };

  const sidebarStyle: React.CSSProperties = {
    width: sidebarWidth,
    background: '#0b1220',
    color: '#ffffff',
    padding: '20px 16px',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: 18,
    fontWeight: 700,
    marginBottom: 12,
  };

  const navStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    marginTop: 8,
  };

  const linkBase: React.CSSProperties = {
    color: 'white',
    textDecoration: 'none',
    padding: '8px 10px',
    borderRadius: 6,
    fontSize: 14,
  };

  const mainStyle: React.CSSProperties = {
    flex: 1,
    background: '#f5f7fb',
    padding: 24,
    boxSizing: 'border-box',
  };

  const footerNoteStyle: React.CSSProperties = {
    marginTop: 'auto',
    fontSize: 12,
    color: '#cbd5e1',
  };

  const [route, setRoute] = useState<'dashboard'|'sync'|'history'|'logs'|'settings'>('dashboard');

  const renderRoute = () => {
    switch (route) {
      case 'dashboard': return <Dashboard />;
      case 'sync': return <SyncWizard />;
      case 'history': return <History />;
      case 'logs': return <Logs />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div style={layoutStyle}>
      <aside style={sidebarStyle}>
        <div style={titleStyle}>Inventory App</div>

        <nav style={navStyle} aria-label="Main navigation">
          <div onClick={() => setRoute('dashboard')} style={{ ...linkBase, ...(route==='dashboard' ? { background: 'rgba(255,255,255,0.08)', fontWeight: 700 } : {}) }}>Dashboard</div>
          <div onClick={() => setRoute('sync')} style={{ ...linkBase, ...(route==='sync' ? { background: 'rgba(255,255,255,0.08)', fontWeight: 700 } : {}) }}>Sync Wizard</div>
          <div onClick={() => setRoute('history')} style={{ ...linkBase, ...(route==='history' ? { background: 'rgba(255,255,255,0.08)', fontWeight: 700 } : {}) }}>History</div>
          <div onClick={() => setRoute('logs')} style={{ ...linkBase, ...(route==='logs' ? { background: 'rgba(255,255,255,0.08)', fontWeight: 700 } : {}) }}>Logs</div>
          <div onClick={() => setRoute('settings')} style={{ ...linkBase, ...(route==='settings' ? { background: 'rgba(255,255,255,0.08)', fontWeight: 700 } : {}) }}>Settings</div>
        </nav>

        <div style={footerNoteStyle}>v1.0 — Local mock data</div>
      </aside>

      <main style={mainStyle}>
        {renderRoute()}
      </main>
    </div>
  );
};

export default App;
