import React, { useState } from 'react';
import Header from './components/Header';
import Springboard from './components/Springboard';
import FBDIStudio from './components/FBDIStudio';
import BIPStudio from './components/BIPStudio';
import RESTSandbox from './components/RESTSandbox';
import FinancialsWorkarea from './components/FinancialsWorkarea';
import HCMWorkarea from './components/HCMWorkarea';
import ProcurementWorkarea from './components/ProcurementWorkarea';
import OICMapper from './components/OICMapper';
import StudyHub from './components/StudyHub';

import { 
  INITIAL_INVOICES, 
  INITIAL_WORKERS, 
  INITIAL_PURCHASE_ORDERS 
} from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('springboard');
  const [environment, setEnvironment] = useState('DEV-SANDBOX-01');
  const [userRole, setUserRole] = useState('FIN_CONSULTANT');

  // Shared State
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [workers, setWorkers] = useState(INITIAL_WORKERS);
  const [pos, setPos] = useState(INITIAL_PURCHASE_ORDERS);
  const [notificationCount, setNotificationCount] = useState(2);

  // Callback when FBDI imports a new invoice
  const handleImportSuccess = (newInvoice) => {
    setInvoices([newInvoice, ...invoices]);
    setNotificationCount(prev => prev + 1);
  };

  // Callback when REST Sandbox posts a new invoice
  const handleAddInvoiceFromRest = (newInvoice) => {
    setInvoices([newInvoice, ...invoices]);
    setNotificationCount(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-stone-900 font-sans flex flex-col">
      
      {/* Oracle Redwood Global Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        environment={environment}
        setEnvironment={setEnvironment}
        userRole={userRole}
        setUserRole={setUserRole}
        notificationCount={notificationCount}
      />

      {/* Main App Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {activeTab === 'springboard' && (
          <Springboard
            setActiveTab={setActiveTab}
            invoices={invoices}
            workers={workers}
            pos={pos}
          />
        )}

        {activeTab === 'fbdi' && (
          <FBDIStudio onImportSuccess={handleImportSuccess} />
        )}

        {activeTab === 'bip' && (
          <BIPStudio invoices={invoices} workers={workers} />
        )}

        {activeTab === 'rest' && (
          <RESTSandbox invoices={invoices} onAddInvoice={handleAddInvoiceFromRest} />
        )}

        {activeTab === 'financials' && (
          <FinancialsWorkarea invoices={invoices} setInvoices={setInvoices} />
        )}

        {activeTab === 'hcm' && (
          <HCMWorkarea workers={workers} setWorkers={setWorkers} />
        )}

        {activeTab === 'procurement' && (
          <ProcurementWorkarea pos={pos} setPos={setPos} />
        )}

        {activeTab === 'oic' && (
          <OICMapper />
        )}

        {activeTab === 'study' && (
          <StudyHub />
        )}

      </main>

      {/* Oracle Redwood Global Footer */}
      <footer className="bg-[#1C1B1A] text-stone-400 text-xs py-4 border-t border-stone-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-stone-300">Oracle Fusion Cloud Practice Workbench v26C</span>
            <span className="text-stone-600">|</span>
            <span className="text-amber-400">Environment: {environment}</span>
          </div>

          <div className="text-stone-500 text-[11px]">
            Created for hands-on learning: Technical (FBDI, BIP, REST, OIC) & Functional (AP, GL, HCM, SCM)
          </div>
        </div>
      </footer>

    </div>
  );
}
