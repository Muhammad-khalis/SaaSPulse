import React from 'react';

const ServerCard = ({ server }) => {
  if (!server) return null;

  // Status Colors Mapping Dictionary for HCI standards
  const statusStyles = {
    online: {
      badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      dot: 'bg-emerald-500 animate-pulse'
    },
    warning: {
      badge: 'bg-amber-50 text-amber-700 border-amber-200',
      dot: 'bg-amber-500'
    },
    offline: {
      badge: 'bg-rose-50 text-rose-700 border-rose-200',
      dot: 'bg-rose-500'
    }
  };

  const currentStyle = statusStyles[server.status] || statusStyles.online;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between transition-all hover:shadow-md">
      
      {/* Top Section: Name & Live Status Badge */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h4 className="font-bold text-slate-800 text-lg tracking-tight leading-snug">
            {server.name || 'Unknown Node'}
          </h4>
          <p className="text-xs text-slate-400 mt-1 font-medium">
            Region: {server.region || 'N/A'} | ID: <span className="font-mono text-[11px]">{server.id}</span>
          </p>
        </div>

        {/* 🚀 HCI FIXED STATUS BADGE: Perfectly aligned and padded */}
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${currentStyle.badge}`}>
          {/* Live Indicator Dot */}
          <span className={`h-2 w-2 rounded-full flex-shrink-0 ${currentStyle.dot}`}></span>
          {/* Status String */}
          <span className="leading-none">{server.status}</span>
        </span>
      </div>

      {/* Middle Section: System Resource Utility Bars */}
      <div className="space-y-4 mt-2">
        {/* 1. CPU Progress Bar */}
        <div>
          <div className="flex justify-between items-center text-xs mb-1">
            <span className="text-slate-500 font-semibold">CPU Usage</span>
            <span className="font-mono font-bold text-slate-700">{server.cpu || 0}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ease-out ${server.status === 'warning' ? 'bg-amber-500' : 'bg-indigo-600'}`}
              style={{ width: `${server.status === 'offline' ? 0 : server.cpu || 0}%` }}
            ></div>
          </div>
        </div>

        {/* 2. RAM Progress Bar */}
        <div>
          <div className="flex justify-between items-center text-xs mb-1">
            <span className="text-slate-500 font-semibold">RAM Allocation</span>
            <span className="font-mono font-bold text-slate-700">{server.ram || 0}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div 
              className="h-full bg-emerald-500 transition-all duration-500 ease-out"
              style={{ width: `${server.status === 'offline' ? 0 : server.ram || 0}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Node Infrastructure Context Footer */}
      <div className="border-t border-slate-100 pt-4 mt-6 flex justify-between items-center text-xs text-slate-400 font-medium">
        <span>Continuous Uptime</span>
        <span className="font-mono font-bold text-slate-600">
          {server.status === 'offline' ? '0d 0h' : server.uptime || '24d 8h'}
        </span>
      </div>

    </div>
  );
};

export default ServerCard;