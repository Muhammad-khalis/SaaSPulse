import React, { useState, useEffect } from 'react';
import MainLayout from './layouts/MainLayout';
import MetricsGrid from './features/monitor/MetricsGrid';
import LogTable from './features/logs/LogTable';
import mockData from './mock/data.json';

function App() {
  const [servers, setServers] = useState([]);
  const [logs, setLogs] = useState([]);
  const [systemStats, setSystemStats] = useState({ total: 0, online: 0, warning: 0, offline: 0 });

  // 1. Load Initial Data
  useEffect(() => {
    setServers(mockData.servers || []);
    setLogs(mockData.logs || []);
  }, []);

  // 2. 🚀 CENTRAL SYNC ENGINE: Har 4 seconds baad data fluctuate karna aur cross-log generate karna
  useEffect(() => {
    if (servers.length === 0) return;

    const interval = setInterval(() => {
      let logTriggered = null;

      // A. Update Servers State
      setServers(prevServers => {
        return prevServers.map(server => {
          if (server.status === 'offline') return server;

          const cpuChange = Math.floor(Math.random() * 15) - 7; // Greater variance for active triggers
          let newCpu = Math.max(15, Math.min(98, (server.cpu || 50) + cpuChange));
          let newStatus = 'online';

          if (newCpu > 85) {
            newStatus = 'warning';
            // Agar pehle status warning nahi tha aur ab hua hai, toh log generate karo
            if (server.status === 'online') {
              logTriggered = {
                id: `log-${Date.now()}`,
                timestamp: new Date().toLocaleTimeString(),
                server: server.name,
                level: 'warning',
                message: `High resource usage detected! CPU utilization spiked to ${newCpu}%.`
              };
            }
          }

          return { ...server, cpu: newCpu, status: newStatus };
        });
      });

      // B. Inject New Log to Table Top if generated (HCI Pattern Sync)
      if (logTriggered) {
        setLogs(prevLogs => [logTriggered, ...prevLogs]);
      }

    }, 4000);

    return () => clearInterval(interval);
  }, [servers]);

  // 3. Recalculate Aggregated Stats
  useEffect(() => {
    const stats = servers.reduce((acc, s) => {
      acc.total += 1;
      if (s.status === 'online') acc.online += 1;
      if (s.status === 'warning') acc.warning += 1;
      if (s.status === 'offline') acc.offline += 1;
      return acc;
    }, { total: 0, online: 0, warning: 0, offline: 0 });
    setSystemStats(stats);
  }, [servers]);

  return (
    <MainLayout>
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">SaaS Cloud Monitor</h1>
          <p className="text-sm text-slate-500 mt-1">Real-time status tracking and architectural metrics logs.</p>
        </div>
        <div className="bg-indigo-50 border border-indigo-100 text-indigo-700 px-4 py-2 rounded-xl text-xs font-semibold self-start md:self-auto">
          📅 System Date: May 24, 2026
        </div>
      </div>

      <div className="space-y-8">
        {/* State passed down as props to sync components */}
        <MetricsGrid customServers={servers} customStats={systemStats} />
        <LogTable customLogs={logs} />
      </div>
    </MainLayout>
  );
}

export default App;