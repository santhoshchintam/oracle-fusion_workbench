import React from 'react';
import { 
  Building2, 
  Bell, 
  Search, 
  ShieldCheck, 
  Server, 
  User, 
  Sparkles,
  Database,
  Grid
} from 'lucide-react';

export default function Header({ 
  activeTab, 
  setActiveTab, 
  environment, 
  setEnvironment, 
  userRole, 
  setUserRole,
  notificationCount 
}) {
  return (
    <header className="redwood-header-bg text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand & Instance Switcher */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setActiveTab('springboard')}
              className="flex items-center space-x-2 text-white hover:opacity-90 transition-opacity"
            >
              <div className="w-9 h-9 rounded-lg redwood-accent-bg flex items-center justify-center shadow-inner">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-bold text-lg leading-tight tracking-wide font-sans flex items-center gap-1">
                  ORACLE <span className="font-normal text-amber-400">Fusion Cloud</span>
                </span>
                <span className="text-xs text-amber-200/80 font-mono">Enterprise Practice Workbench</span>
              </div>
            </button>

            <div className="hidden md:flex items-center pl-4 border-l border-zinc-700/80 space-x-2">
              <Server className="w-3.5 h-3.5 text-amber-400" />
              <select 
                value={environment}
                onChange={(e) => setEnvironment(e.target.value)}
                className="bg-zinc-800 text-xs font-mono border border-zinc-700 text-amber-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-amber-500"
              >
                <option value="DEV-SANDBOX-01">DEV-SANDBOX-01 (11.13.26.08)</option>
                <option value="TEST-INSTANCE-02">TEST-INSTANCE-02 (26C Update)</option>
                <option value="PROD-SIMULATOR">PROD-SIMULATOR (Read-Only)</option>
              </select>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('springboard')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 ${
                activeTab === 'springboard' 
                  ? 'bg-amber-600/30 text-amber-300 border border-amber-500/40' 
                  : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              Springboard
            </button>
            <button
              onClick={() => setActiveTab('fbdi')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                activeTab === 'fbdi' ? 'bg-amber-600/30 text-amber-300 border border-amber-500/40' : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              FBDI Import
            </button>
            <button
              onClick={() => setActiveTab('bip')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                activeTab === 'bip' ? 'bg-amber-600/30 text-amber-300 border border-amber-500/40' : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              BIP Studio
            </button>
            <button
              onClick={() => setActiveTab('rest')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                activeTab === 'rest' ? 'bg-amber-600/30 text-amber-300 border border-amber-500/40' : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              REST APIs
            </button>
            <button
              onClick={() => setActiveTab('financials')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                activeTab === 'financials' ? 'bg-amber-600/30 text-amber-300 border border-amber-500/40' : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              Financials (AP/GL)
            </button>
            <button
              onClick={() => setActiveTab('study')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1 ${
                activeTab === 'study' ? 'bg-amber-600/30 text-amber-300 border border-amber-500/40' : 'text-amber-400 hover:bg-zinc-800'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Quiz & Guides
            </button>
          </div>

          {/* User Profile & Role Selector */}
          <div className="flex items-center space-x-3">
            
            {/* Active Role Selector */}
            <div className="hidden sm:flex items-center space-x-1.5 bg-zinc-800/80 px-2.5 py-1 rounded border border-zinc-700 text-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <select
                value={userRole}
                onChange={(e) => setUserRole(e.target.value)}
                className="bg-transparent text-zinc-200 text-xs font-medium focus:outline-none cursor-pointer"
              >
                <option value="FIN_CONSULTANT" className="bg-zinc-800">Financials Specialist (AP/GL)</option>
                <option value="INTEGRATION_DEV" className="bg-zinc-800">Integration Developer (FBDI/BIP/REST)</option>
                <option value="HCM_SPECIALIST" className="bg-zinc-800">HCM Implementation Consultant</option>
                <option value="ORACLE_ADMIN" className="bg-zinc-800">Fusion Admin (All Roles)</option>
              </select>
            </div>

            {/* Notification Bell (Simulated ESS Job Notifications) */}
            <button 
              onClick={() => alert(`Active ESS Jobs status: All scheduled processes running smoothly in ${environment}`)}
              className="relative p-2 text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-full transition-colors"
              title="ESS Job Notifications"
            >
              <Bell className="w-5 h-5" />
              {notificationCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-amber-500 text-black text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {notificationCount}
                </span>
              )}
            </button>

            {/* User Profile Badge */}
            <div className="flex items-center space-x-2 pl-2 border-l border-zinc-700">
              <div className="w-8 h-8 rounded-full bg-amber-700 text-amber-100 flex items-center justify-center font-semibold text-xs border border-amber-500/50">
                OF
              </div>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}
