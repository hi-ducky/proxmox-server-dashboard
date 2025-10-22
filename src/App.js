import logo from './logo.svg';
import './App.css';
import ServerCard from './components/ServerCard';
import { getValue } from '@testing-library/user-event/dist/utils';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Server Dashboard</h1>
        <div className="card-container">
          <ServerCard
            title= "CPU Usage"
            value= "45%"
            label= "8 cores active"
            />
          <ServerCard
            title= "RAM Usage"
            value= "60%"
            label= "9.6 GB / 16 GB"
            />
          <ServerCard
            title= "Disk Usage"
            value= "75%"
            label= "750 GB / 1 TB"
            />
          <ServerCard
            title= "Network"
            value= "128 Mbps"
            label= "Upload: 45 Mbps"
            />
        </div>
      </header>
    </div>
  );
}

export default App;
