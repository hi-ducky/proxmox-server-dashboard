import { useState, useEffect } from 'react';
import './App.css';
import ServerCard from './components/ServerCard';

function App() {
  const [stats, setStats] = useState({
    cpu: { value: 45, label: '8 cores active' },
    ram: { value: 60, label: '9.6 GB / 16 GB' },
    disk: { value: 75, label: '750 GB / 1 TB' },
    network: { value: 128, label: 'Upload: 45 Mbps' },
  });

  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleTimeString());

  const [viewMode, setViewMode] = useState('grid');

  const refreshStats = () => {
    // simulated random stats
    const newStats = {
      cpu: {
        value: Math.floor(Math.random() * 100),
        label: '8 cores active'
      },
      ram: {
        value: Math.floor(Math.random() * 100),
        label: `${(Math.random() * 16).toFixed(1)} GB / 16 GB`
      },
      disk: {
        value: Math.floor(Math.random() * 100),
        label: `${(Math.random() * 1000).toFixed(0)} GB / 1 TB`
      },
      network: {
        value: Math.floor(Math.random() * 500),
        label: `Upload: ${Math.floor(Math.random() * 100)} Mbps`
      }
    };
    
    setStats(newStats);
    setLastUpdated(new Date().toLocaleTimeString());
  };

  useEffect(() => {
    // auto refresh every 5 seconds
    const interval = setInterval(refreshStats, 5000);
    
    // cleanup on unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Server Dashboard</h1>
        {/* View toggle buttons */}
        <div className="view-controls">
          <button 
            className={`view-button ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            Grid View
          </button>
          <button 
            className={`view-button ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            List View
          </button>
        </div>

        <button className="refresh-button" onClick={refreshStats}>
          Refresh Stats
        </button>
        <p className="last-updated">Last updated: {lastUpdated}</p>
        <div className={`card-container ${viewMode === 'list' ? 'list-view' : 'grid-view'}`}>
          <ServerCard 
            title="CPU Usage" 
            value={`${stats.cpu.value}%`}
            label={stats.cpu.label}
          />
          <ServerCard 
            title="RAM Usage" 
            value={`${stats.ram.value}%`}
            label={stats.ram.label}
          />
          <ServerCard 
            title="Disk Usage" 
            value={`${stats.disk.value}%`}
            label={stats.disk.label}
          />
          <ServerCard 
            title="Network" 
            value={`${stats.network.value} Mbps`}
            label={stats.network.label}
          />
        </div>
      </header>
    </div>
  );
}

export default App;