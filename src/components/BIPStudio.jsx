import React, { useState } from 'react';
import { 
  Database, 
  Play, 
  Code, 
  FileCode, 
  CheckCircle2, 
  RefreshCw, 
  Layers, 
  Table, 
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { BIP_PRESET_QUERIES } from '../data/mockData';

export default function BIPStudio({ invoices, workers }) {
  const [selectedPresetId, setSelectedPresetId] = useState('ap_invoices_query');
  const activePreset = BIP_PRESET_QUERIES.find(q => q.id === selectedPresetId) || BIP_PRESET_QUERIES[0];

  const [sqlText, setSqlText] = useState(activePreset.sql);
  const [paramValues, setParamValues] = useState({
    ':p_org_id': '204',
    ':p_from_date': '2026-01-01',
    ':p_period_name': 'AUG-26',
    ':p_person_num': 'EMP-9081'
  });

  const [activeOutputTab, setActiveOutputTab] = useState('table'); // 'table' | 'xml' | 'schema'
  const [isRunning, setIsRunning] = useState(false);
  const [queryExecuted, setQueryExecuted] = useState(true);

  // Switch Preset Query
  const handlePresetSelect = (id) => {
    setSelectedPresetId(id);
    const preset = BIP_PRESET_QUERIES.find(q => q.id === id);
    if (preset) {
      setSqlText(preset.sql);
    }
  };

  const handleRunQuery = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setQueryExecuted(true);
    }, 400);
  };

  // Generate BIP Data Model XML structure output
  const generateXmlOutput = () => {
    if (selectedPresetId === 'ap_invoices_query') {
      return `<?xml version="1.0" encoding="UTF-8"?>
<!-- Oracle BI Publisher Data Engine XML Export -->
<DATA_DS>
  <G_1>
    ${invoices.map(inv => `
    <G_INVOICE>
      <INVOICE_ID>${inv.invoiceId}</INVOICE_ID>
      <INVOICE_NUM>${inv.invoiceNum}</INVOICE_NUM>
      <INVOICE_AMOUNT>${inv.invoiceAmount.toFixed(2)}</INVOICE_AMOUNT>
      <INVOICE_DATE>${inv.invoiceDate}</INVOICE_DATE>
      <INVOICE_CURRENCY_CODE>${inv.currency}</INVOICE_CURRENCY_CODE>
      <SUPPLIER_NAME>${inv.supplierName}</SUPPLIER_NAME>
      <SUPPLIER_SITE>${inv.supplierSite}</SUPPLIER_SITE>
      <APPROVAL_STATUS>${inv.approvalStatus}</APPROVAL_STATUS>
      <PAYMENT_STATUS_FLAG>${inv.paymentStatus}</PAYMENT_STATUS_FLAG>
    </G_INVOICE>`).join('')}
  </G_1>
</DATA_DS>`;
    } else {
      return `<?xml version="1.0" encoding="UTF-8"?>
<DATA_DS>
  <G_1>
    ${workers.map(w => `
    <G_WORKER>
      <PERSON_ID>${w.personId}</PERSON_ID>
      <PERSON_NUMBER>${w.personNumber}</PERSON_NUMBER>
      <FIRST_NAME>${w.firstName}</FIRST_NAME>
      <LAST_NAME>${w.lastName}</LAST_NAME>
      <JOB_NAME>${w.jobTitle}</JOB_NAME>
      <DEPARTMENT_NAME>${w.department}</DEPARTMENT_NAME>
    </G_WORKER>`).join('')}
  </G_1>
</DATA_DS>`;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between bg-white p-5 rounded-xl border border-stone-200 shadow-sm gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-amber-600 text-white flex items-center justify-center shadow-inner">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              Oracle BI Publisher (BIP) SQL Data Model Studio
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-mono font-normal">
                Data Model Builder
              </span>
            </h1>
            <p className="text-xs text-stone-500">
              Query physical Oracle Fusion Cloud tables (<code className="text-amber-700 font-semibold">AP_INVOICES_ALL</code>, <code className="text-amber-700 font-semibold">GL_JE_HEADERS</code>, <code className="text-amber-700 font-semibold">PER_ALL_PEOPLE_F</code>), test bind variables, and generate XML data sets.
            </p>
          </div>
        </div>

        {/* Preset Query Switcher */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-stone-600">Sample Query:</span>
          <select
            value={selectedPresetId}
            onChange={(e) => handlePresetSelect(e.target.value)}
            className="bg-stone-50 border border-stone-300 text-xs font-semibold rounded-lg px-3 py-1.5 focus:ring-1 focus:ring-amber-500"
          >
            {BIP_PRESET_QUERIES.map(q => (
              <option key={q.id} value={q.id}>{q.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: SQL Code Editor & Parameter Bind Variables */}
        <div className="lg:col-span-6 redwood-card p-5 flex flex-col space-y-4">
          
          <div className="flex items-center justify-between border-b border-stone-200 pb-2">
            <h2 className="text-sm font-bold text-stone-900 flex items-center gap-2">
              <Code className="w-4 h-4 text-amber-700" />
              SQL Statement Data Set (<code className="text-xs font-mono text-stone-500">{activePreset.module}</code>)
            </h2>
            <span className="text-[11px] text-stone-400 font-mono">Oracle SQL Syntax</span>
          </div>

          {/* SQL Editor */}
          <div className="relative">
            <textarea
              value={sqlText}
              onChange={(e) => setSqlText(e.target.value)}
              rows={12}
              className="w-full bg-stone-950 text-amber-300 font-mono text-xs p-3.5 rounded-lg border border-stone-800 focus:outline-none focus:ring-1 focus:ring-amber-500 leading-relaxed"
            />
          </div>

          {/* Bind Variables Inputs */}
          <div className="bg-stone-50 p-3.5 rounded-lg border border-stone-200 space-y-2">
            <span className="text-xs font-bold text-stone-700 block uppercase tracking-wider">
              Data Model Bind Parameters
            </span>
            <div className="grid grid-cols-2 gap-3">
              {activePreset.parameters.map(param => (
                <div key={param.name}>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-0.5">
                    {param.label} (<code className="text-amber-700">{param.name}</code>)
                  </label>
                  <input
                    type="text"
                    value={paramValues[param.name] || param.defaultValue}
                    onChange={(e) => setParamValues({ ...paramValues, [param.name]: e.target.value })}
                    className="w-full bg-white border border-stone-300 rounded px-2.5 py-1 text-xs font-mono"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Execute SQL Button */}
          <button
            onClick={handleRunQuery}
            disabled={isRunning}
            className="py-2.5 px-4 bg-amber-700 hover:bg-amber-800 text-white rounded-lg font-bold text-xs flex items-center justify-center gap-2 shadow transition-colors"
          >
            {isRunning ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Executing Data Model Query...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                Execute BIP Data Model SQL Query
              </>
            )}
          </button>
        </div>

        {/* Right Side: Data Results Output */}
        <div className="lg:col-span-6 redwood-card flex flex-col justify-between overflow-hidden">
          
          {/* Subtabs */}
          <div className="bg-stone-900 text-white px-4 py-2.5 flex items-center justify-between border-b border-stone-800">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setActiveOutputTab('table')}
                className={`px-3 py-1 text-xs font-mono rounded transition-colors flex items-center gap-1.5 ${
                  activeOutputTab === 'table' ? 'bg-amber-700 text-white font-bold' : 'text-stone-400 hover:text-white'
                }`}
              >
                <Table className="w-3.5 h-3.5" />
                Tabular View ({invoices.length} Rows)
              </button>
              <button
                onClick={() => setActiveOutputTab('xml')}
                className={`px-3 py-1 text-xs font-mono rounded transition-colors flex items-center gap-1.5 ${
                  activeOutputTab === 'xml' ? 'bg-amber-700 text-white font-bold' : 'text-stone-400 hover:text-white'
                }`}
              >
                <FileCode className="w-3.5 h-3.5" />
                Sample XML Output
              </button>
              <button
                onClick={() => setActiveOutputTab('schema')}
                className={`px-3 py-1 text-xs font-mono rounded transition-colors flex items-center gap-1.5 ${
                  activeOutputTab === 'schema' ? 'bg-amber-700 text-white font-bold' : 'text-stone-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                Table Schema Joins
              </button>
            </div>
          </div>

          {/* Results Tab View */}
          <div className="p-4 bg-white flex-1 overflow-auto min-h-[380px]">
            
            {activeOutputTab === 'table' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-stone-100 text-stone-700 font-bold border-b border-stone-200">
                      <th className="p-2 font-mono">INVOICE_ID</th>
                      <th className="p-2 font-mono">INVOICE_NUM</th>
                      <th className="p-2 font-mono">SUPPLIER_NAME</th>
                      <th className="p-2 font-mono">AMOUNT</th>
                      <th className="p-2 font-mono">STATUS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 font-mono text-stone-800">
                    {invoices.map((inv) => (
                      <tr key={inv.invoiceId} className="hover:bg-amber-50/50">
                        <td className="p-2 text-stone-500">{inv.invoiceId}</td>
                        <td className="p-2 font-bold text-amber-800">{inv.invoiceNum}</td>
                        <td className="p-2">{inv.supplierName}</td>
                        <td className="p-2 font-bold text-stone-900">${inv.invoiceAmount.toFixed(2)}</td>
                        <td className="p-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            inv.status === 'Validated' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {inv.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeOutputTab === 'xml' && (
              <div className="bg-stone-950 p-3.5 rounded-lg border border-stone-800 font-mono text-xs text-emerald-300 overflow-x-auto">
                <pre>{generateXmlOutput()}</pre>
              </div>
            )}

            {activeOutputTab === 'schema' && (
              <div className="space-y-3 text-xs">
                <h3 className="font-bold text-stone-800 uppercase tracking-wider">
                  Oracle Fusion Key Table Joins Reference
                </h3>
                <div className="space-y-2 font-mono">
                  <div className="p-3 bg-stone-50 rounded border border-stone-200">
                    <span className="text-amber-800 font-bold block">AP_INVOICES_ALL &harr; AP_INVOICE_LINES_ALL</span>
                    <p className="text-stone-600 text-[11px] mt-0.5">Joined on: <code className="bg-stone-200 px-1">INVOICE_ID</code></p>
                  </div>
                  <div className="p-3 bg-stone-50 rounded border border-stone-200">
                    <span className="text-amber-800 font-bold block">AP_INVOICES_ALL &harr; PO_HEADERS_ALL</span>
                    <p className="text-stone-600 text-[11px] mt-0.5">Joined on: <code className="bg-stone-200 px-1">PO_HEADER_ID</code></p>
                  </div>
                  <div className="p-3 bg-stone-50 rounded border border-stone-200">
                    <span className="text-amber-800 font-bold block">GL_JE_LINES &harr; GL_CODE_COMBINATIONS</span>
                    <p className="text-stone-600 text-[11px] mt-0.5">Joined on: <code className="bg-stone-200 px-1">CODE_COMBINATION_ID</code></p>
                  </div>
                </div>
              </div>
            )}

          </div>

          <div className="bg-stone-100 px-4 py-2 text-[11px] text-stone-500 border-t border-stone-200 flex items-center justify-between">
            <span>Data Engine: Oracle BI Publisher Enterprise 12c / Fusion Cloud</span>
            <span className="text-emerald-700 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Query executed in 0.042 seconds
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}
