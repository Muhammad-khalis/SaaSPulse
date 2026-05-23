import React from 'react';

const MainLayout = ({ children }) => {
  return (
    // 1. Poori screen ka vertical grid set karna jo scroll block karega
    <div className="flex h-screen w-screen bg-slate-50 overflow-hidden font-sans antialiased text-slate-900">
      
      {/* 2. SIDEBAR LAYER (Sticky by default using h-full) */}
      <aside className="hidden md:flex flex-col w-64 h-full bg-slate-900 text-slate-400 border-r border-slate-800">
        <div className="h-16 flex items-center px-6 border-b border-slate-800 bg-slate-950/40">
          <span className="text-white font-black text-xl tracking-wider">⚡ SaaS Pulse</span>
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <a href="#" className="flex items-center px-4 py-2.5 bg-indigo-600 text-white font-bold rounded-xl shadow-sm transition-all">
            📊 Cloud Monitor
          </a>
          <a href="#" className="flex items-center px-4 py-2.5 hover:bg-slate-800 hover:text-slate-200 rounded-xl transition-all">
            ⚙️ Node Settings
          </a>
        </nav>
      </aside>

      {/* 3. MAIN WORKSPACE CONTAINER */}
      <div className="flex flex-col flex-1 h-full overflow-hidden">
        
        {/* 4. NAVBAR LAYER: Sticky Configuration using sticky top-0 */}
        <header className="sticky top-0 z-40 h-16 w-full bg-white border-b border-slate-200 px-6 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <span className="md:hidden text-xl font-bold text-slate-800">⚡ SaasPulse</span>
            <div className="hidden md:flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-lg text-xs font-semibold text-slate-500 border border-slate-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Gateway Connected
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs font-bold text-slate-800 leading-tight">Admin Console</p>
              <p className="text-[10px] text-slate-400 font-mono">Role: Infrastructure</p>
            </div>
            <div className="h-9 w-9 rounded-full bg-indigo-600 text-white font-black text-xs flex items-center justify-between p-2.5 shadow-inner">
              RI
            </div>
          </div>
        </header>

        {/* 5. 🚀 HCI SCROLL ENGINE: Sirf yeh area scroll hoga, navbar apni jagah freeze rahegi */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>

      </div>
    </div>
  );
};

export default MainLayout;