import React, { useState } from 'react';
import { 
  Code2, 
  Send, 
  Copy, 
  CheckCircle2, 
  FileJson, 
  Terminal, 
  Sparkles,
  Layers,
  Globe
} from 'lucide-react';
import { REST_PRESET_ENDPOINTS } from '../data/mockData';

export default function RESTSandbox({ invoices, onAddInvoice }) {
  const [selectedEndpointId, setSelectedEndpointId] = useState('create_ap_invoice');
  const activeEndpoint = REST_PRESET_ENDPOINTS.find(e => e.id === selectedEndpointId) || REST_PRESET_ENDPOINTS[0];

  const [method, setMethod] = useState(activeEndpoint.method);
  const [urlPath, setUrlPath] = useState(activeEndpoint.path);
  const [requestBodyJson, setRequestBodyJson] = useState(JSON.stringify(activeEndpoint.body, null, 2) || '');

  // Response State
  const [isSending, setIsSending] = useState(false);
  const [responseStatus, setResponseStatus] = useState(null);
  const [responseBody, setResponseBody] = useState(null);
  const [copiedCurl, setCopiedCurl] = useState(false);

  const handleEndpointSelect = (id) => {
    setSelectedEndpointId(id);
    const ep = REST_PRESET_ENDPOINTS.find(e => e.id === id);
    if (ep) {
      setMethod(ep.method);
      setUrlPath(ep.path);
      setRequestBodyJson(ep.body ? JSON.stringify(ep.body, null, 2) : '');
      setResponseStatus(null);
      setResponseBody(null);
    }
  };

  const handleSendRequest = () => {
    setIsSending(true);
    setResponseStatus(null);
    setResponseBody(null);

    setTimeout(() => {
      setIsSending(false);

      if (method === 'POST' && selectedEndpointId === 'create_ap_invoice') {
        try {
          const parsed = JSON.parse(requestBodyJson);
          setResponseStatus(201);
          setResponseBody({
            InvoiceId: `INV-${Math.floor(3000 + Math.random() * 7000)}`,
            InvoiceNumber: parsed.InvoiceNumber || "REST-INV-999",
            InvoiceAmount: parsed.InvoiceAmount || 4500.00,
            InvoiceCurrency: parsed.InvoiceCurrency || "USD",
            InvoiceDate: parsed.InvoiceDate || "2026-08-16",
            BusinessUnit: parsed.BusinessUnit || "US1 Business Unit",
            Supplier: parsed.Supplier || "Acme Global Supplies LLC",
            SupplierSite: parsed.SupplierSite || "SEATTLE_HQ",
            ApprovalStatus: "Not Submitted",
            PaymentStatus: "Unpaid",
            links: [
              { rel: "self", href: `https://fa-instance.oraclecloud.com${urlPath}/${parsed.InvoiceNumber}` }
            ]
          });

          // Add to mock invoices list
          onAddInvoice({
            invoiceId: `INV-${Math.floor(3000 + Math.random() * 7000)}`,
            invoiceNum: parsed.InvoiceNumber || "REST-INV-999",
            supplierName: parsed.Supplier || "Acme Global Supplies LLC",
            supplierSite: parsed.SupplierSite || "SEATTLE_HQ",
            invoiceAmount: parsed.InvoiceAmount || 4500.00,
            currency: 'USD',
            invoiceDate: parsed.InvoiceDate || "2026-08-16",
            businessUnit: parsed.BusinessUnit || "US1 Business Unit",
            poNumber: 'PO-REST-01',
            status: 'Unvalidated',
            approvalStatus: 'Not Submitted',
            accountingStatus: 'Unaccounted',
            paymentStatus: 'Unpaid',
            lines: [
              { lineNum: 1, type: 'Item', amount: parsed.InvoiceAmount || 4500.00, distributionCombo: '01-110-5100-000-0000', description: 'REST API Created Invoice Line' }
            ]
          });

        } catch (e) {
          setResponseStatus(400);
          setResponseBody({ error: "Malformed JSON Request Body syntax" });
        }
      } else if (method === 'GET') {
        setResponseStatus(200);
        setResponseBody({
          items: invoices.map(inv => ({
            InvoiceId: inv.invoiceId,
            InvoiceNumber: inv.invoiceNum,
            Supplier: inv.supplierName,
            Amount: inv.invoiceAmount,
            Status: inv.status
          })),
          count: invoices.length,
          hasMore: false
        });
      } else {
        setResponseStatus(201);
        setResponseBody({
          PersonNumber: "EMP-9912",
          FirstName: "Daniel",
          LastName: "Rios",
          AssignmentStatus: "ACTIVE_PROCESS",
          CreatedDate: "2026-08-16T10:20:00Z"
        });
      }
    }, 600);
  };

  const getCurlCommand = () => {
    return `curl -X ${method} \\
  'https://fa-instance.oraclecloud.com${urlPath}' \\
  -H 'Content-Type: application/vnd.oracle.adf.resourceitem+json' \\
  -H 'Authorization: Basic RklOX0NPTlNVTFRBTlQ6T3JhY2xlMTIzIQ==' ${method !== 'GET' && requestBodyJson ? `\\
  -d '${requestBodyJson.replace(/\n/g, '')}'` : ''}`;
  };

  const copyCurl = () => {
    navigator.clipboard.writeText(getCurlCommand());
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between bg-white p-5 rounded-xl border border-stone-200 shadow-sm gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-sky-600 text-white flex items-center justify-center shadow-inner">
            <Code2 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              Oracle Fusion REST API Sandbox
              <span className="text-xs px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 font-mono font-normal">
                ADF REST Framework
              </span>
            </h1>
            <p className="text-xs text-stone-500">
              Test Oracle Fusion REST endpoints (<code className="text-sky-700 font-semibold">/fscmRestApi</code>, <code className="text-sky-700 font-semibold">/hcmRestApi</code>), send JSON payloads, and inspect HTTP response status codes.
            </p>
          </div>
        </div>

        {/* Preset Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-stone-600">Sample Endpoint:</span>
          <select
            value={selectedEndpointId}
            onChange={(e) => handleEndpointSelect(e.target.value)}
            className="bg-stone-50 border border-stone-300 text-xs font-semibold rounded-lg px-3 py-1.5 focus:ring-1 focus:ring-sky-500"
          >
            {REST_PRESET_ENDPOINTS.map(ep => (
              <option key={ep.id} value={ep.id}>{ep.method} - {ep.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* API Request Builder Bar */}
      <div className="redwood-card p-4 space-y-4">
        <div className="flex flex-col md:flex-row items-center gap-3">
          
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className={`font-mono text-xs font-bold px-3 py-2 rounded border focus:outline-none ${
              method === 'POST' ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-sky-100 text-sky-800 border-sky-300'
            }`}
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PATCH">PATCH</option>
          </select>

          <div className="flex-1 w-full relative">
            <span className="absolute left-3 top-2.5 text-xs text-stone-400 font-mono">
              https://fa-instance.oraclecloud.com
            </span>
            <input
              type="text"
              value={urlPath}
              onChange={(e) => setUrlPath(e.target.value)}
              className="w-full bg-stone-50 border border-stone-300 rounded pl-[240px] pr-3 py-1.5 font-mono text-xs text-stone-800 focus:bg-white focus:ring-1 focus:ring-sky-500"
            />
          </div>

          <button
            onClick={handleSendRequest}
            disabled={isSending}
            className="w-full md:w-auto px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded font-bold text-xs flex items-center justify-center gap-2 shadow transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            Send Request
          </button>
        </div>

        {/* Headers preview */}
        <div className="flex items-center gap-2 text-[11px] text-stone-500 font-mono pt-1 border-t border-stone-100">
          <span className="font-semibold text-stone-700">Headers:</span>
          <span className="bg-stone-100 px-2 py-0.5 rounded border border-stone-200">
            Content-Type: application/vnd.oracle.adf.resourceitem+json
          </span>
          <span className="bg-stone-100 px-2 py-0.5 rounded border border-stone-200">
            Authorization: Basic RklOX...
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Payload Input */}
        <div className="lg:col-span-6 redwood-card p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
              <FileJson className="w-4 h-4 text-sky-600" />
              JSON Request Body Payload
            </span>
            <button
              onClick={copyCurl}
              className="text-[11px] text-sky-700 hover:text-sky-900 font-semibold flex items-center gap-1 bg-sky-50 px-2 py-1 rounded border border-sky-200"
            >
              <Copy className="w-3 h-3" />
              {copiedCurl ? 'Copied cURL!' : 'Copy cURL'}
            </button>
          </div>

          <textarea
            value={requestBodyJson}
            onChange={(e) => setRequestBodyJson(e.target.value)}
            rows={14}
            disabled={method === 'GET'}
            placeholder={method === 'GET' ? '// GET requests do not require a JSON body' : '// Edit JSON payload here...'}
            className="w-full bg-stone-950 text-sky-300 font-mono text-xs p-3.5 rounded-lg border border-stone-800 focus:outline-none focus:ring-1 focus:ring-sky-500 leading-relaxed disabled:opacity-50"
          />
        </div>

        {/* Right Response Output */}
        <div className="lg:col-span-6 redwood-card p-4 space-y-3 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-2 border-b border-stone-200">
            <span className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-sky-600" />
              HTTP Response Viewer
            </span>
            {responseStatus && (
              <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-bold ${
                responseStatus === 201 || responseStatus === 200 ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-red-100 text-red-800'
              }`}>
                HTTP Status: {responseStatus} {responseStatus === 201 ? 'Created' : 'OK'}
              </span>
            )}
          </div>

          <div className="bg-stone-950 p-4 rounded-lg border border-stone-800 font-mono text-xs overflow-auto flex-1 min-h-[280px]">
            {isSending ? (
              <div className="flex items-center justify-center py-20 text-sky-400 space-x-2">
                <span className="animate-spin w-4 h-4 border-2 border-sky-400 border-t-transparent rounded-full" />
                <span>Invoking Oracle Fusion REST Endpoint...</span>
              </div>
            ) : responseBody ? (
              <pre className="text-emerald-300 leading-relaxed">
                {JSON.stringify(responseBody, null, 2)}
              </pre>
            ) : (
              <div className="text-stone-500 py-20 text-center italic">
                Click "Send Request" to invoke endpoint...
              </div>
            )}
          </div>

          <div className="text-[11px] text-stone-500 flex items-center justify-between pt-1">
            <span>Framework: Oracle ADF REST Framework v11.13.18.05</span>
            {responseStatus === 201 && (
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> AP Invoice auto-created in Financials Workarea!
              </span>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
