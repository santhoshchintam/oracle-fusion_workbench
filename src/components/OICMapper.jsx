import React, { useState } from 'react';
import { 
  Workflow, 
  ArrowRight, 
  CheckCircle2, 
  RefreshCw, 
  Sparkles,
  Link2,
  Code
} from 'lucide-react';

export default function OICMapper() {
  const [mappings, setMappings] = useState([
    { sourceField: 'invoice_id', targetField: 'InvoiceNumber', transform: 'concat("INV-", source)', active: true },
    { sourceField: 'vendor_name', targetField: 'Supplier', transform: 'uppercase(source)', active: true },
    { sourceField: 'total_val', targetField: 'InvoiceAmount', transform: 'number(source)', active: true },
    { sourceField: 'txn_date', targetField: 'InvoiceDate', transform: 'date-format("YYYY-MM-DD")', active: true }
  ]);

  const [testSourceJson, setTestSourceJson] = useState(JSON.stringify({
    invoice_id: "88902",
    vendor_name: "Acme Global Supplies LLC",
    total_val: 14500.00,
    txn_date: "2026-08-16T12:00:00Z"
  }, null, 2));

  const [transformedOutput, setTransformedOutput] = useState(null);

  const handleRunTransformation = () => {
    try {
      const src = JSON.parse(testSourceJson);
      setTransformedOutput({
        InvoiceNumber: `INV-${src.invoice_id}`,
        Supplier: (src.vendor_name || '').toUpperCase(),
        InvoiceAmount: Number(src.total_val),
        InvoiceDate: (src.txn_date || '').split('T')[0],
        BusinessUnit: "US1 Business Unit",
        _integrationMeta: {
          flowId: "SALESFORCE_TO_FUSION_AP_INV_01",
          status: "SUCCESS"
        }
      });
    } catch (e) {
      setTransformedOutput({ error: "Invalid JSON Source Payload" });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between bg-white p-5 rounded-xl border border-stone-200 shadow-sm gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-rose-600 text-white flex items-center justify-center shadow-inner">
            <Workflow className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              Oracle Integration Cloud (OIC) Visual Data Mapper
              <span className="text-xs px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-mono font-normal">
                XSLT / JSON Transformer
              </span>
            </h1>
            <p className="text-xs text-stone-500">
              Simulate OIC Integration flow mapping third-party payloads into Oracle Fusion Cloud REST target objects.
            </p>
          </div>
        </div>

        <button
          onClick={handleRunTransformation}
          className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-lg shadow flex items-center gap-2 transition-colors"
        >
          <Sparkles className="w-4 h-4" /> Test OIC Data Transformation Flow
        </button>
      </div>

      {/* Visual Field Mapping Grid */}
      <div className="redwood-card p-5 space-y-4">
        <h2 className="text-sm font-bold text-stone-900 flex items-center gap-2 pb-2 border-b border-stone-200">
          <Link2 className="w-4 h-4 text-rose-600" />
          Field-Level XSLT Transformation Mappings
        </h2>

        <div className="space-y-3 text-xs font-mono">
          {mappings.map((m, i) => (
            <div key={i} className="flex flex-col sm:flex-row items-center justify-between p-3 bg-stone-50 rounded border border-stone-200 gap-3">
              <div className="flex items-center space-x-2">
                <span className="bg-sky-100 text-sky-800 px-2.5 py-1 rounded font-bold">
                  {m.sourceField}
                </span>
                <span className="text-stone-400 font-normal">(&#x2192; Source)</span>
              </div>

              <div className="flex items-center space-x-2 text-stone-500">
                <ArrowRight className="w-4 h-4 text-rose-600" />
                <span className="bg-stone-200 text-stone-800 px-2 py-0.5 rounded text-[10px]">
                  {m.transform}
                </span>
                <ArrowRight className="w-4 h-4 text-rose-600" />
              </div>

              <div className="flex items-center space-x-2">
                <span className="bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded font-bold">
                  {m.targetField}
                </span>
                <span className="text-stone-400 font-normal">(Target REST)</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payload Tester split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Source JSON */}
        <div className="redwood-card p-4 space-y-3">
          <span className="text-xs font-bold text-stone-800 block">Source JSON Payload (Salesforce / Legacy ERP)</span>
          <textarea
            value={testSourceJson}
            onChange={(e) => setTestSourceJson(e.target.value)}
            rows={10}
            className="w-full bg-stone-950 text-sky-300 font-mono text-xs p-3.5 rounded-lg border border-stone-800 focus:outline-none leading-relaxed"
          />
        </div>

        {/* Transformed Target JSON */}
        <div className="redwood-card p-4 space-y-3">
          <span className="text-xs font-bold text-stone-800 block">Transformed Fusion REST Target Payload</span>
          <div className="bg-stone-950 p-3.5 rounded-lg border border-stone-800 font-mono text-xs overflow-auto min-h-[220px]">
            {transformedOutput ? (
              <pre className="text-emerald-300 leading-relaxed">
                {JSON.stringify(transformedOutput, null, 2)}
              </pre>
            ) : (
              <p className="text-stone-500 py-16 text-center italic">
                Click "Test OIC Data Transformation Flow" to view mapped output...
              </p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
