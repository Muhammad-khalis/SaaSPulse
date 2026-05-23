// ya file har server ka individual detail card banayega

import React from 'react';

// ServerCard ek dynamic 'server' object prop accept karta hai

const ServerCard = ({ server }) => {
  
  // Dynamic Badge Color Assignment based on Server Status
  // Yeh object hamare status ke mutabiq sahi color utility uthayega (Professional Standard)
  const statusStyles = {
    online: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    warning: 'bg-amber-100 text-amber-800 border-amber-200',
    offline: 'bg-rose-100 text-rose-800 border-rose-200'
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
      
      {/* Card Header: Server Name & Badge */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-bold text-slate-800 text-lg">{server.name}</h3>
          <p className="text-xs text-slate-400 mt-0.5">Region: {server.region} | ID: {server.id}</p>
        </div>
        
        {/* Status Badge loading dynamically */}
        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${statusStyles[server.status]}`}>
          ● {server.status.toUpperCase()}
        </span>
      </div>

      {/* Card Body: Resource Utilization Metrics */}
      <div className="mt-4 space-y-4">
        
        {/* CPU Metric Progress Bar */}
        <div>
          <div className="flex justify-between text-xs font-medium text-slate-500 mb-1">
            <span>CPU Usage</span>
            <span className="font-bold text-slate-700">{server.cpu}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            {/* Width dynamic inline style se manage ho rahi hai */}
            <div 
              className={`h-2 rounded-full transition-all duration-500 ${server.cpu > 80 ? 'bg-rose-500' : 'bg-indigo-500'}`}
              style={{ width: `${server.cpu}%` }}
            ></div>
          </div>
        </div>

        {/* RAM Metric Progress Bar */}
        <div>
          <div className="flex justify-between text-xs font-medium text-slate-500 mb-1">
            <span>RAM Allocation</span>
            <span className="font-bold text-slate-700">{server.ram}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-500 ${server.ram > 80 ? 'bg-rose-500' : 'bg-emerald-500'}`}
              style={{ width: `${server.ram}%` }}
            ></div>
          </div>
        </div>

      </div>

      {/* Card Footer: Uptime Data */}
      <div className="mt-5 pt-3 border-t border-slate-100 flex justify-between text-xs text-slate-400">
        <span>Continuous Uptime</span>
        <span className="font-medium text-slate-600">{server.uptime}</span>
      </div>

    </div>
  );
};

export default ServerCard;