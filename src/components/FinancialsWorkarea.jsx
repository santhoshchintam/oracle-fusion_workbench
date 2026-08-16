import React, { useState } from 'react';
import { 
  CreditCard, 
  CheckCircle2, 
  AlertCircle, 
  DollarSign, 
  FileCheck, 
  ArrowRight, 
  Layers, 
  BookOpen, 
  Sparkles,
  RefreshCw,
  Plus
} from 'lucide-react';

export default function FinancialsWorkarea({ invoices, setInvoices }) {
  const [selectedInvoiceId, setSelectedInvoiceId] = useState(invoices[0]?.invoiceId || null);
  const selectedInvoice = invoices.find(i => i.invoiceId === selectedInvoiceId) || invoices[0];

  const [activeTab, setActiveTab] = useState('invoices'); // 'invoices' | 'sla' | 'gl'
  const [actionMessage, setActionMessage] = useState(null);

  // Validate Invoice Action
  const handleValidateInvoice = (id) => {
    setInvoices(invoices.map(inv => {
      if (inv.invoiceId === id) {
        return { ...inv, status: 'Validated', approvalStatus: 'Approved' };
      }
      return inv;
    }));
    setActionMessage(`Invoice ${id} successfully validated & approved!`);
    setTimeout(() => setActionMessage(null), 3000);
  };

  // Run Subledger Accounting (SLA) Create Accounting Job
  const handleCreateAccounting = (id) => {
    setInvoices(invoices.map(inv => {
      if (inv.invoiceId === id) {
        return { ...inv, accountingStatus: 'Accounted' };
      }
      return inv;
    }));
    setActionMessage(`Create Accounting (SLA) job complete for ${id}! Journal entries created in GL_JE_HEADERS.`);
    setTimeout(() => setActionMessage(null), 3500);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between bg-white p-5 rounded-xl border border-stone-200 shadow-sm gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-stone-900 text-amber-400 flex items-center justify-center shadow-inner">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              Payables & General Ledger Workarea (Financials)
              <span className="text-xs px-2 py-0.5 rounded-full bg-stone-100 text-stone-800 font-mono font-normal border border-stone-300">
                US1 Business Unit
              </span>
            </h1>
            <p className="text-xs text-stone-500">
              Manage AP Invoice lifecycle: Create &rarr; Validate &rarr; Run Subledger Accounting (SLA) &rarr; Post to General Ledger (GL).
            </p>
          </div>
        </div>

        {/* Action Toast */}
        {actionMessage && (
          <div className="bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs px-3 py-1.5 rounded-lg flex items-center gap-2 font-semibold animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            {actionMessage}
          </div>
        )}
      </div>

      {/* Subnav Tabs */}
      <div className="flex items-center space-x-2 border-b border-stone-200 pb-2">
        <button
          onClick={() => setActiveTab('invoices')}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-2 ${
            activeTab === 'invoices' ? 'bg-stone-900 text-amber-400 shadow' : 'text-stone-600 hover:bg-stone-200/60'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          AP Invoices Workbench ({invoices.length})
        </button>
        <button
          onClick={() => setActiveTab('sla')}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-2 ${
            activeTab === 'sla' ? 'bg-stone-900 text-amber-400 shadow' : 'text-stone-600 hover:bg-stone-200/60'
          }`}
        >
          <Layers className="w-4 h-4" />
          Subledger Accounting (SLA) Engine
        </button>
        <button
          onClick={() => setActiveTab('gl')}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-2 ${
            activeTab === 'gl' ? 'bg-stone-900 text-amber-400 shadow' : 'text-stone-600 hover:bg-stone-200/60'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          General Ledger (GL) Journal Batches
        </button>
      </div>

      {activeTab === 'invoices' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Table: Invoices List */}
          <div className="lg:col-span-7 redwood-card overflow-hidden">
            <div className="p-4 bg-stone-50 border-b border-stone-200 flex items-center justify-between">
              <span className="text-xs font-bold text-stone-800">Invoices Directory</span>
              <span className="text-[11px] text-stone-500 font-mono">Ledger: US Primary Ledger</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-stone-100 text-stone-700 font-bold border-b border-stone-200">
                    <th className="p-3 font-mono">Invoice Number</th>
                    <th className="p-3 font-mono">Supplier</th>
                    <th className="p-3 font-mono">Amount</th>
                    <th className="p-3 font-mono">Validation</th>
                    <th className="p-3 font-mono">SLA Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 font-mono">
                  {invoices.map((inv) => (
                    <tr
                      key={inv.invoiceId}
                      onClick={() => setSelectedInvoiceId(inv.invoiceId)}
                      className={`cursor-pointer transition-colors ${
                        selectedInvoiceId === inv.invoiceId ? 'bg-amber-50/80 border-l-4 border-amber-600' : 'hover:bg-stone-50'
                      }`}
                    >
                      <td className="p-3 font-bold text-stone-900">{inv.invoiceNum}</td>
                      <td className="p-3 text-stone-600">{inv.supplierName}</td>
                      <td className="p-3 font-bold text-stone-900">${inv.invoiceAmount.toFixed(2)}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          inv.status === 'Validated' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {inv.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          inv.accountingStatus === 'Accounted' ? 'bg-sky-100 text-sky-800' : 'bg-stone-200 text-stone-700'
                        }`}>
                          {inv.accountingStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Panel: Invoice Detail & Lifecycle Actions */}
          {selectedInvoice && (
            <div className="lg:col-span-5 redwood-card p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                <div>
                  <span className="text-[10px] text-stone-400 font-mono uppercase">Selected Invoice Details</span>
                  <h3 className="text-base font-bold text-stone-900">{selectedInvoice.invoiceNum}</h3>
                </div>
                <span className="text-base font-extrabold text-amber-800 font-mono">
                  ${selectedInvoice.invoiceAmount.toFixed(2)} USD
                </span>
              </div>

              {/* Attributes Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-stone-500 block text-[11px]">Supplier Site</span>
                  <span className="font-semibold text-stone-800">{selectedInvoice.supplierSite}</span>
                </div>
                <div>
                  <span className="text-stone-500 block text-[11px]">PO Number</span>
                  <span className="font-semibold text-stone-800 font-mono">{selectedInvoice.poNumber || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-stone-500 block text-[11px]">Approval Status</span>
                  <span className="font-semibold text-stone-800">{selectedInvoice.approvalStatus}</span>
                </div>
                <div>
                  <span className="text-stone-500 block text-[11px]">Payment Status</span>
                  <span className="font-semibold text-stone-800">{selectedInvoice.paymentStatus}</span>
                </div>
              </div>

              {/* Invoice Distributions Table */}
              <div className="space-y-1 pt-2">
                <span className="text-xs font-bold text-stone-700 block">Line Distributions</span>
                <div className="bg-stone-50 p-2.5 rounded border border-stone-200 font-mono text-[11px] space-y-1">
                  {selectedInvoice.lines.map((l) => (
                    <div key={l.lineNum} className="flex items-center justify-between text-stone-700">
                      <span>Line {l.lineNum}: {l.description}</span>
                      <span className="font-bold">${l.amount.toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="text-emerald-700 font-semibold pt-1 border-t border-stone-200">
                    Distribution: {selectedInvoice.lines[0]?.distributionCombo}
                  </div>
                </div>
              </div>

              {/* Lifecycle Actions */}
              <div className="pt-4 border-t border-stone-200 space-y-2">
                <span className="text-xs font-bold text-stone-800 block">Fusion Lifecycle Actions:</span>
                
                <button
                  onClick={() => handleValidateInvoice(selectedInvoice.invoiceId)}
                  disabled={selectedInvoice.status === 'Validated'}
                  className="w-full py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded flex items-center justify-center gap-2 disabled:opacity-50 transition-colors"
                >
                  <FileCheck className="w-4 h-4" />
                  {selectedInvoice.status === 'Validated' ? 'Invoice Validated' : 'Validate Invoice & Approve'}
                </button>

                <button
                  onClick={() => handleCreateAccounting(selectedInvoice.invoiceId)}
                  disabled={selectedInvoice.accountingStatus === 'Accounted'}
                  className="w-full py-2 px-3 bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs rounded flex items-center justify-center gap-2 disabled:opacity-50 transition-colors"
                >
                  <Layers className="w-4 h-4" />
                  {selectedInvoice.accountingStatus === 'Accounted' ? 'Accounting Complete (Accounted)' : 'Run Create Accounting (SLA Engine)'}
                </button>
              </div>
            </div>
          )}

        </div>
      )}

      {/* SLA Engine Inspector View */}
      {activeTab === 'sla' && selectedInvoice && (
        <div className="redwood-card p-6 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-stone-200">
            <div>
              <h2 className="text-base font-bold text-stone-900 flex items-center gap-2">
                Subledger Accounting (SLA) Rule Inspector
              </h2>
              <p className="text-xs text-stone-500">
                Rule Definition for Event Type: <code className="font-mono text-amber-800 font-bold">INVOICE CREATED</code>
              </p>
            </div>
            <span className="text-xs font-mono px-3 py-1 bg-stone-900 text-amber-300 rounded font-bold">
              Subledger Application: Payables (AP)
            </span>
          </div>

          <div className="bg-stone-950 p-5 rounded-lg border border-stone-800 text-stone-200 text-xs font-mono space-y-4">
            <span className="text-emerald-400 font-bold block">
              # Generated Accounting Journal Entries for {selectedInvoice.invoiceNum}
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-stone-900 p-3.5 rounded border border-stone-800 space-y-1">
                <span className="text-amber-400 font-bold block">DEBIT ENTRY (Expense Line)</span>
                <p className="text-stone-300">Account: <code className="text-emerald-300">{selectedInvoice.lines[0]?.distributionCombo}</code></p>
                <p className="text-stone-300">Amount: <code className="text-amber-300 font-bold">${selectedInvoice.invoiceAmount.toFixed(2)} USD</code></p>
                <p className="text-stone-500 text-[10px]">Journal Line Type: Item Expense</p>
              </div>

              <div className="bg-stone-900 p-3.5 rounded border border-stone-800 space-y-1">
                <span className="text-amber-400 font-bold block">CREDIT ENTRY (AP Liability)</span>
                <p className="text-stone-300">Account: <code className="text-emerald-300">01-000-2000-000-0000</code></p>
                <p className="text-stone-300">Amount: <code className="text-amber-300 font-bold">${selectedInvoice.invoiceAmount.toFixed(2)} USD</code></p>
                <p className="text-stone-500 text-[10px]">Journal Line Type: Payables Liability</p>
              </div>
            </div>

            <div className="pt-2 border-t border-stone-800 text-stone-400 flex items-center justify-between text-[11px]">
              <span>SLA Accounting Rule Set: US AP Standard Accrual</span>
              <span className="text-emerald-400 font-bold">&check; Balanced Accounting Entry (DR = CR)</span>
            </div>
          </div>
        </div>
      )}

      {/* GL Journal Batches View */}
      {activeTab === 'gl' && (
        <div className="redwood-card p-5 space-y-4">
          <h2 className="text-base font-bold text-stone-900">General Ledger (GL) Posted Batches</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-stone-100 text-stone-700 font-bold border-b border-stone-200">
                  <th className="p-3 font-mono">Batch Name</th>
                  <th className="p-3 font-mono">Period</th>
                  <th className="p-3 font-mono">Source</th>
                  <th className="p-3 font-mono">Category</th>
                  <th className="p-3 font-mono">Total Debit</th>
                  <th className="p-3 font-mono">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 font-mono">
                <tr className="hover:bg-stone-50">
                  <td className="p-3 font-bold text-amber-800">AP_PAYABLES_AUG26_BATCH_01</td>
                  <td className="p-3">AUG-26</td>
                  <td className="p-3">Payables</td>
                  <td className="p-3">Purchase Invoices</td>
                  <td className="p-3 font-bold">$131,500.50</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">POSTED</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
