import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  Play, 
  Download, 
  CheckCircle2, 
  AlertTriangle, 
  Terminal, 
  Copy, 
  RefreshCw,
  FileCode,
  Layers,
  Sparkles,
  Info
} from 'lucide-react';

export default function FBDIStudio({ onImportSuccess }) {
  const [templateType, setTemplateType] = useState('ApInvoicesInterface');
  
  // Form State for AP Invoices Interface
  const [invoiceNum, setInvoiceNum] = useState('FBDI-INV-8088');
  const [supplierName, setSupplierName] = useState('Acme Global Supplies LLC');
  const [supplierSite, setSupplierSite] = useState('SEATTLE_HQ');
  const [invoiceAmount, setInvoiceAmount] = useState('15000.00');
  const [invoiceDate, setInvoiceDate] = useState('2026-08-16');
  const [poNumber, setPoNumber] = useState('PO-884920');
  const [businessUnit, setBusinessUnit] = useState('US1 Business Unit');
  const [glAccount, setGlAccount] = useState('01-110-5100-000-0000');

  // Terminal & Execution State
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionLogs, setExecutionLogs] = useState([]);
  const [importStatus, setImportStatus] = useState(null);
  const [activeSubTab, setActiveSubTab] = useState('csv'); // 'csv' | 'ctl' | 'ess'

  // Generate CSV Content according to Oracle Fusion FBDI specification
  const generateHeaderCsv = () => {
    return `*Invoice Number,*Business Unit,*Supplier Name,*Supplier Site,Invoice Amount,Invoice Date,Invoice Currency,PO Number,Description
${invoiceNum},${businessUnit},${supplierName},${supplierSite},${invoiceAmount},${invoiceDate},USD,${poNumber},FBDI Batch Upload Invoice`;
  };

  const generateLinesCsv = () => {
    return `*Invoice Number,*Line Number,Line Type,Amount,*Dist Code Combination,Description
${invoiceNum},1,Item,${invoiceAmount},${glAccount},FBDI Line Item Expense Distribution`;
  };

  const generateControlFile = () => {
    return `-- Oracle Fusion SQLLdr Control File (.ctl) for ${templateType}
LOAD DATA
INFILE 'AP_INVOICES_INTERFACE.csv'
APPEND INTO TABLE AP_INVOICES_INTERFACE
FIELDS TERMINATED BY ',' OPTIONALLY ENCLOSED BY '"'
TRAILING NULLCOLS
(
  INVOICE_NUM               CHAR(50),
  BUSINESS_UNIT_NAME        CHAR(240),
  VENDOR_NAME               CHAR(240),
  VENDOR_SITE_CODE          CHAR(15),
  INVOICE_AMOUNT            DECIMAL EXTERNAL,
  INVOICE_DATE              DATE "YYYY-MM-DD",
  INVOICE_CURRENCY_CODE     CHAR(15),
  PO_NUMBER                 CHAR(50),
  DESCRIPTION               CHAR(240),
  LOAD_REQUEST_ID           EXPRESSION "ESS_JOB_REQ_ID.NEXTVAL"
)`;
  };

  // Run Simulated ESS Batch Load Job
  const runESSJob = () => {
    setIsExecuting(true);
    setExecutionLogs([]);
    setImportStatus(null);
    setActiveSubTab('ess');

    const requestId = Math.floor(10000000 + Math.random() * 90000000);
    const logs = [];

    const addLog = (msg) => {
      logs.push(`[${new Date().toLocaleTimeString()}] ${msg}`);
      setExecutionLogs([...logs]);
    };

    setTimeout(() => addLog(`[ESS JOB INIT] Submitting Job: Load Interface File for Import (Process ID: ${requestId})`), 400);
    setTimeout(() => addLog(`[UCM CHECK] Fetching zip archive 'ApInvoicesInterface_${requestId}.zip' from Universal Content Management...`), 1000);
    setTimeout(() => addLog(`[SQLLDR] Unzipping AP_INVOICES_INTERFACE.csv and AP_INVOICE_LINES_INTERFACE.csv...`), 1800);
    setTimeout(() => addLog(`[SQLLDR] Parsing Control File ApInvoicesInterface.ctl...`), 2500);
    setTimeout(() => addLog(`[STAGING] Inserted 1 record into AP_INVOICES_INTERFACE table.`), 3200);
    setTimeout(() => addLog(`[STAGING] Inserted 1 record into AP_INVOICE_LINES_INTERFACE table.`), 3700);
    setTimeout(() => addLog(`[ESS RUNNER] Triggering Sub-Job: 'Import Payables Invoices' (Business Unit: ${businessUnit})...`), 4500);
    setTimeout(() => addLog(`[VALIDATION] Validating Supplier Site '${supplierSite}', Currency 'USD', Date '${invoiceDate}'... OK.`), 5300);
    setTimeout(() => {
      addLog(`[SUCCESS] ESS Job ${requestId} completed with status: SUCCEEDED.`);
      addLog(`[SYSTEM] 1 Invoice (${invoiceNum}) moved from interface staging to base table AP_INVOICES_ALL.`);
      setIsExecuting(false);
      setImportStatus('SUCCESS');

      // Callback to add imported invoice into live mock state
      onImportSuccess({
        invoiceId: `INV-${Math.floor(2000 + Math.random() * 8000)}`,
        invoiceNum,
        supplierName,
        supplierSite,
        invoiceAmount: parseFloat(invoiceAmount),
        currency: 'USD',
        invoiceDate,
        businessUnit,
        poNumber,
        status: 'Unvalidated',
        approvalStatus: 'Not Submitted',
        accountingStatus: 'Unaccounted',
        paymentStatus: 'Unpaid',
        lines: [
          { lineNum: 1, type: 'Item', amount: parseFloat(invoiceAmount), distributionCombo: glAccount, description: 'FBDI Imported Line Item' }
        ]
      });
    }, 6200);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between bg-white p-5 rounded-xl border border-stone-200 shadow-sm gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-inner">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              FBDI File-Based Data Import Workbench
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono font-normal">
                Macro & Interface Generator
              </span>
            </h1>
            <p className="text-xs text-stone-500">
              Build compliant Oracle Fusion CSV datasets, inspect SQLLdr control files, and simulate ESS batch load jobs.
            </p>
          </div>
        </div>

        {/* Template Switcher */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-stone-600">FBDI Template:</span>
          <select
            value={templateType}
            onChange={(e) => setTemplateType(e.target.value)}
            className="bg-stone-50 border border-stone-300 text-xs font-mono rounded-lg px-3 py-1.5 focus:ring-1 focus:ring-emerald-500 font-semibold"
          >
            <option value="ApInvoicesInterface">ApInvoicesInterface.xlsm (AP Invoices)</option>
            <option value="GlInterface">GlInterface.xlsm (GL Journals)</option>
            <option value="WorkerImport">WorkerImport.xlsm (HCM Workers)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Form: Input Business Parameters */}
        <div className="lg:col-span-5 redwood-card p-5 space-y-4">
          <h2 className="text-sm font-bold text-stone-900 pb-2 border-b border-stone-200 flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-600" />
            FBDI Header & Line Data Input
          </h2>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-stone-700 mb-1">Invoice Number *</label>
              <input
                type="text"
                value={invoiceNum}
                onChange={(e) => setInvoiceNum(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded px-2.5 py-1.5 font-mono focus:bg-white focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Invoice Amount ($) *</label>
                <input
                  type="number"
                  value={invoiceAmount}
                  onChange={(e) => setInvoiceAmount(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded px-2.5 py-1.5 font-mono focus:bg-white focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Invoice Date *</label>
                <input
                  type="date"
                  value={invoiceDate}
                  onChange={(e) => setInvoiceDate(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded px-2.5 py-1.5 font-mono focus:bg-white focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Supplier Name *</label>
              <select
                value={supplierName}
                onChange={(e) => setSupplierName(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded px-2 py-1.5 focus:bg-white"
              >
                <option value="Acme Global Supplies LLC">Acme Global Supplies LLC</option>
                <option value="TechSolutions Cloud Corp">TechSolutions Cloud Corp</option>
                <option value="Oracle Consulting Services">Oracle Consulting Services</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Supplier Site *</label>
                <input
                  type="text"
                  value={supplierSite}
                  onChange={(e) => setSupplierSite(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded px-2.5 py-1.5 font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-stone-700 mb-1">PO Number</label>
                <input
                  type="text"
                  value={poNumber}
                  onChange={(e) => setPoNumber(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded px-2.5 py-1.5 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">GL Code Combination (COA) *</label>
              <input
                type="text"
                value={glAccount}
                onChange={(e) => setGlAccount(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded px-2.5 py-1.5 font-mono text-emerald-700 font-semibold"
              />
              <span className="text-[10px] text-stone-400 block mt-0.5">Format: Company-Department-Account-Sub-Intercompany</span>
            </div>

            <div className="pt-3">
              <button
                onClick={runESSJob}
                disabled={isExecuting}
                className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-xs flex items-center justify-center gap-2 shadow-md disabled:opacity-50 transition-colors"
              >
                {isExecuting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Executing ESS Interface Job...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-white" />
                    Submit ESS Import Batch Job
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Output Tabs: CSV Code, CTL Control File, ESS Logs */}
        <div className="lg:col-span-7 redwood-card flex flex-col justify-between overflow-hidden">
          
          {/* Sub Tab Header */}
          <div className="bg-stone-900 text-white px-4 py-2.5 flex items-center justify-between border-b border-stone-800">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setActiveSubTab('csv')}
                className={`px-3 py-1 text-xs font-mono rounded transition-colors ${
                  activeSubTab === 'csv' ? 'bg-emerald-600 text-white font-bold' : 'text-stone-400 hover:text-white'
                }`}
              >
                AP_INVOICES_INTERFACE.csv
              </button>
              <button
                onClick={() => setActiveSubTab('ctl')}
                className={`px-3 py-1 text-xs font-mono rounded transition-colors ${
                  activeSubTab === 'ctl' ? 'bg-emerald-600 text-white font-bold' : 'text-stone-400 hover:text-white'
                }`}
              >
                ApInvoicesInterface.ctl
              </button>
              <button
                onClick={() => setActiveSubTab('ess')}
                className={`px-3 py-1 text-xs font-mono rounded transition-colors flex items-center gap-1.5 ${
                  activeSubTab === 'ess' ? 'bg-amber-600 text-white font-bold' : 'text-stone-400 hover:text-white'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                ESS Terminal Logs {isExecuting && <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />}
              </button>
            </div>

            <button
              onClick={() => alert('FBDI Macro ZIP template downloaded!')}
              className="text-stone-300 hover:text-white text-xs flex items-center gap-1 bg-stone-800 px-2.5 py-1 rounded border border-stone-700"
            >
              <Download className="w-3.5 h-3.5" />
              Download .ZIP Bundle
            </button>
          </div>

          {/* Sub Tab Content */}
          <div className="p-4 bg-stone-950 text-stone-200 font-mono text-xs overflow-x-auto min-h-[340px] flex-1">
            
            {activeSubTab === 'csv' && (
              <div className="space-y-4">
                <div>
                  <span className="text-emerald-400 font-bold block mb-1"># File 1: AP_INVOICES_INTERFACE.csv (Header Record)</span>
                  <pre className="p-3 bg-stone-900 rounded border border-stone-800 text-emerald-300 leading-relaxed">
                    {generateHeaderCsv()}
                  </pre>
                </div>

                <div>
                  <span className="text-emerald-400 font-bold block mb-1"># File 2: AP_INVOICE_LINES_INTERFACE.csv (Line Distributions)</span>
                  <pre className="p-3 bg-stone-900 rounded border border-stone-800 text-emerald-300 leading-relaxed">
                    {generateLinesCsv()}
                  </pre>
                </div>
              </div>
            )}

            {activeSubTab === 'ctl' && (
              <div>
                <span className="text-amber-400 font-bold block mb-1"># Oracle SQLLdr Script Syntax</span>
                <pre className="p-3 bg-stone-900 rounded border border-stone-800 text-stone-300 leading-relaxed">
                  {generateControlFile()}
                </pre>
              </div>
            )}

            {activeSubTab === 'ess' && (
              <div className="space-y-2">
                <span className="text-amber-400 font-bold block border-b border-stone-800 pb-1">
                  # Oracle Enterprise Scheduler Service (ESS) Execution Terminal
                </span>
                {executionLogs.length === 0 ? (
                  <p className="text-stone-500 py-8 text-center italic">
                    Click "Submit ESS Import Batch Job" on the left to trigger execution...
                  </p>
                ) : (
                  <div className="space-y-1">
                    {executionLogs.map((log, i) => (
                      <div key={i} className="leading-relaxed">
                        {log.includes('SUCCESS') ? (
                          <span className="text-emerald-400 font-bold">{log}</span>
                        ) : log.includes('INIT') || log.includes('ESS RUNNER') ? (
                          <span className="text-amber-300 font-semibold">{log}</span>
                        ) : (
                          <span className="text-stone-300">{log}</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>

          {/* Footer Note */}
          <div className="bg-stone-900 px-4 py-2 text-[11px] text-stone-400 flex items-center justify-between border-t border-stone-800">
            <span className="flex items-center gap-1">
              <Info className="w-3.5 h-3.5 text-amber-400" />
              Target Table: <code className="text-amber-300">AP_INVOICES_INTERFACE</code> &rarr; <code className="text-amber-300">AP_INVOICES_ALL</code>
            </span>
            {importStatus === 'SUCCESS' && (
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Staged & Imported to AP Invoices Workarea
              </span>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
