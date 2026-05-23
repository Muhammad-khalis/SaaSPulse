import { useState, useEffect } from 'react';
import mockData from '../../mock/data.json';

export const useMetrics = () => {
  const [servers, setServers] = useState([]);
  const [systemStats, setSystemStats] = useState({
    total: 0,
    online: 0,
    warning: 0,
    offline: 0
  });

  // 1. Initial Data Load
  useEffect(() => {
    if (mockData.servers) {
      setServers(mockData.servers);
    }
  }, []);

  // 2. 🚀 HCI LIVE SIMULATION ENGINE: Har 3 seconds baad data fluctuate karna
  useEffect(() => {
    if (servers.length === 0) return;

    const interval = setInterval(() => {
      setServers(prevServers => {
        return prevServers.map(server => {
          // Offline servers ko simulate nahi karna, woh dead hain
          if (server.status === 'offline') return server;

          // CPU aur RAM ko randomly -5% se +5% tak change karna
          const cpuChange = Math.floor(Math.random() * 11) - 5;
          const ramChange = Math.floor(Math.random() * 11) - 5;

          // Range ko 10% se 98% ke darmiyan control mein rakhna
          let newCpu = Math.max(10, Math.min(98, (server.cpu || 50) + cpuChange));
          let newRam = Math.max(10, Math.min(98, (server.ram || 50) + ramChange));

          // Dynamic Status Thresholds: Agar resources 85% se barhein toh status warning kar do
          let newStatus = 'online';
          if (newCpu > 85 || newRam > 85) {
            newStatus = 'warning';
          }

          return {
            ...server,
            cpu: newCpu,
            ram: newRam,
            status: newStatus
          };
        });
      });
    }, 3000); // 3000ms = 3 seconds refresh cycle

    return () => clearInterval(interval); // Memory leak se bachne ke liye cleanup
  }, [servers.length]);

  // 3. Recalculate Live Summary Metrics whenever servers array updates
  useEffect(() => {
    const stats = servers.reduce((acc, server) => {
      acc.total += 1;
      if (server.status === 'online') acc.online += 1;
      if (server.status === 'warning') acc.warning += 1;
      if (server.status === 'offline') acc.offline += 1;
      return acc;
    }, { total: 0, online: 0, warning: 0, offline: 0 });

    setSystemStats(stats);
  }, [servers]);

  return {
    servers,
    systemStats,
    userInfo: mockData.user
  };
};