import React from 'react';
import { 
  FileSpreadsheet, 
  Database, 
  Code2, 
  CreditCard, 
  Users, 
  Package, 
  Workflow, 
  BarChart3, 
  GraduationCap,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Cpu,
  Layers,
  Zap
} from 'lucide-react';

export default function Springboard({ setActiveTab, invoices, workers, pos }) {
  
  const modules = [
    {
      id: 'fbdi',
      name: 'FBDI Import Studio',
      category: 'Technical / Integration',
      icon: FileSpreadsheet,
      badge: 'High Impact',
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      iconBg: 'bg-emerald-600 text-white',
      description: 'Generate AP/GL/Worker CSV interface files, validate data structures, and simulate ESS batch load jobs.'
    },
    {
      id: 'bip',
      name: 'BI Publisher (BIP)',
      category: 'Reporting & Analytics',
      icon: Database,
      badge: 'SQL Data Models',
      color: 'bg-amber-50 text-amber-700 border-amber-200',
      iconBg: 'bg-amber-600 text-white',
      description: 'Run production SQL queries against Oracle Fusion tables, test bind variables, and generate sample XML datasets.'
    },
    {
      id: 'rest',
      name: 'REST API Sandbox',
      category: 'Integration & Web Services',
      icon: Code2,
      badge: 'FSCM & HCM',
      color: 'bg-sky-50 text-sky-700 border-sky-200',
      iconBg: 'bg-sky-600 text-white',
      description: 'Test Fusion REST endpoints (/fscmRestApi, /hcmRestApi), build JSON request bodies, and generate cURL requests.'
    },
    {
      id: 'financials',
      name: 'Financials (AP & GL)',
      category: 'Functional Module',
      icon: CreditCard,
      badge: `${invoices.length} Invoices`,
      color: 'bg-stone-50 text-stone-700 border-stone-200',
      iconBg: 'bg-stone-800 text-white',
      description: 'Validate AP Invoices, run Subledger Accounting (SLA) engine, and inspect GL Journal Batch entries.'
    },
    {
      id: 'hcm',
      name: 'Global HR (HCM)',
      category: 'Functional Module',
      icon: Users,
      badge: `${workers.length} Employees`,
      color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      iconBg: 'bg-indigo-600 text-white',
      description: 'Manage worker assignments, run the Hire Employee Wizard, and explore legislative data structures.'
    },
    {
      id: 'procurement',
      name: 'Procurement (SCM)',
      category: 'Functional Module',
      icon: Package,
      badge: `${pos.length} Active POs`,
      color: 'bg-purple-50 text-purple-700 border-purple-200',
      iconBg: 'bg-purple-600 text-white',
      description: 'Create purchase orders, review line items, and convert Requisitions into active Purchase Orders.'
    },
    {
      id: 'oic',
      name: 'OIC Visual Mapper',
      category: 'Middleware / PaaS',
      icon: Workflow,
      badge: 'Drag & Drop',
      color: 'bg-rose-50 text-rose-700 border-rose-200',
      iconBg: 'bg-rose-600 text-white',
      description: 'Simulate Oracle Integration Cloud (OIC) visual mapping between third-party JSON and Fusion targets.'
    },
    {
      id: 'study',
      name: 'Study Hub & Certification Quiz',
      category: 'Learning & Exam Prep',
      icon: GraduationCap,
      badge: '20+ Qs Practice',
      color: 'bg-orange-50 text-orange-700 border-orange-200',
      iconBg: 'bg-orange-600 text-white',
      description: 'Master Fusion Architecture, SLA rules, Security Roles (Job/Duty/Data), and test your knowledge with interactive quizzes.'
    }
  ];

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-amber-950 rounded-xl text-white p-6 sm:p-8 shadow-lg border border-amber-900/40 relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 translate-x-8 -translate-y-8 pointer-events-none">
          <Cpu className="w-80 h-80 text-amber-300" />
        </div>
        
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            Oracle Fusion Cloud Practice Workbench
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-amber-50">
            Welcome to your Oracle Fusion Hands-On Simulator
          </h1>

          <p className="text-stone-300 text-sm leading-relaxed">
            Practice real-world enterprise tasks without requiring live instance credentials. Build FBDI macro zip templates, test BI Publisher SQL queries, invoke REST payloads, and explore Subledger Accounting (SLA) workflows right in your browser.
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            <div className="bg-stone-800/80 p-3 rounded-lg border border-stone-700/60">
              <span className="text-xs text-stone-400 block font-mono">Chart of Accounts</span>
              <span className="text-base font-bold text-amber-300">01-110-5100-000</span>
            </div>
            <div className="bg-stone-800/80 p-3 rounded-lg border border-stone-700/60">
              <span className="text-xs text-stone-400 block font-mono">Business Unit</span>
              <span className="text-base font-bold text-amber-300">US1 Business Unit</span>
            </div>
            <div className="bg-stone-800/80 p-3 rounded-lg border border-stone-700/60">
              <span className="text-xs text-stone-400 block font-mono">Primary Ledger</span>
              <span className="text-base font-bold text-amber-300">US Primary Ledger</span>
            </div>
            <div className="bg-stone-800/80 p-3 rounded-lg border border-stone-700/60">
              <span className="text-xs text-stone-400 block font-mono">Simulated ESS Jobs</span>
              <span className="text-base font-bold text-emerald-400">100% Ready</span>
            </div>
          </div>
        </div>
      </div>

      {/* Springboard Grid Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-amber-700" />
              Oracle Redwood Springboard Launcher
            </h2>
            <p className="text-xs text-stone-500">Select a tool or functional workarea to start practicing</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.id}
                onClick={() => setActiveTab(mod.id)}
                className="redwood-card p-5 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/60 group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-10 h-10 rounded-lg ${mod.iconBg} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${mod.color}`}>
                      {mod.badge}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-mono font-semibold text-stone-500 uppercase tracking-wider block">
                      {mod.category}
                    </span>
                    <h3 className="text-base font-bold text-stone-900 group-hover:text-amber-800 transition-colors">
                      {mod.name}
                    </h3>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
                    {mod.description}
                  </p>
                </div>

                <div className="pt-4 mt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-amber-700 group-hover:text-amber-900">
                  <span>Launch Module</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recommended Learning Path */}
      <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-6 space-y-4">
        <h3 className="text-sm font-bold text-amber-950 uppercase tracking-wider flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-600" />
          Recommended 4-Step Oracle Fusion Hands-On Learning Workflow
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
          <div className="bg-white p-3.5 rounded-lg border border-amber-200/60 shadow-sm space-y-1">
            <span className="font-bold text-amber-800 block">Step 1: FBDI Batch Import</span>
            <p className="text-stone-600">Create AP Invoices in the FBDI Studio, view generated CSV lines, and execute the ESS interface job.</p>
          </div>
          <div className="bg-white p-3.5 rounded-lg border border-amber-200/60 shadow-sm space-y-1">
            <span className="font-bold text-amber-800 block">Step 2: BIP Query Building</span>
            <p className="text-stone-600">Run SQL queries on <code className="bg-stone-100 px-1 font-mono">AP_INVOICES_ALL</code> to inspect imported staging records.</p>
          </div>
          <div className="bg-white p-3.5 rounded-lg border border-amber-200/60 shadow-sm space-y-1">
            <span className="font-bold text-amber-800 block">Step 3: Financial Accounting</span>
            <p className="text-stone-600">Navigate to Financials Workarea, validate invoices, and run SLA Create Accounting to create GL entries.</p>
          </div>
          <div className="bg-white p-3.5 rounded-lg border border-amber-200/60 shadow-sm space-y-1">
            <span className="font-bold text-amber-800 block">Step 4: Integration APIs</span>
            <p className="text-stone-600">Use REST Sandbox to issue POST requests and inspect response payload structures.</p>
          </div>
        </div>
      </div>

    </div>
  );
}
