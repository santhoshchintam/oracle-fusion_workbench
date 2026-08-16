import React, { useState } from 'react';
import { 
  Package, 
  ShoppingCart, 
  CheckCircle2, 
  Plus, 
  Layers, 
  Building, 
  DollarSign 
} from 'lucide-react';

export default function ProcurementWorkarea({ pos, setPos }) {
  const [selectedPoId, setSelectedPoId] = useState(pos[0]?.poHeaderId || null);
  const selectedPo = pos.find(p => p.poHeaderId === selectedPoId) || pos[0];

  const [reqDescription, setReqDescription] = useState('Oracle Server Hardware Upgrade');
  const [reqAmount, setReqAmount] = useState('18500.00');
  const [reqSupplier, setReqSupplier] = useState('Acme Global Supplies LLC');
  const [reqApproved, setReqApproved] = useState(false);

  const handleConvertReqToPo = (e) => {
    e.preventDefault();
    const newPoId = `PO-${Math.floor(885100 + Math.random() * 800)}`;
    const newPo = {
      poHeaderId: newPoId,
      supplier: reqSupplier,
      buyer: 'David Miller',
      creationDate: new Date().toISOString().split('T')[0],
      status: 'OPEN',
      totalAmount: parseFloat(reqAmount),
      currency: 'USD',
      businessUnit: 'US1 Business Unit',
      lines: [
        { lineNum: 1, itemDescription: reqDescription, quantity: 1, unitPrice: parseFloat(reqAmount), lineAmount: parseFloat(reqAmount) }
      ]
    };

    setPos([newPo, ...pos]);
    setSelectedPoId(newPoId);
    setReqApproved(true);
    setTimeout(() => setReqApproved(false), 2500);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between bg-white p-5 rounded-xl border border-stone-200 shadow-sm gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-purple-600 text-white flex items-center justify-center shadow-inner">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              Procurement & Purchasing Workarea (SCM)
              <span className="text-xs px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 font-mono font-normal">
                PO_HEADERS_ALL
              </span>
            </h1>
            <p className="text-xs text-stone-500">
              Manage Purchase Orders, line items, and convert Requisitions into active Purchase Orders.
            </p>
          </div>
        </div>

        {reqApproved && (
          <div className="bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs px-3 py-1.5 rounded-lg flex items-center gap-2 font-semibold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Requisition converted to PO!
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Purchase Orders Table */}
        <div className="lg:col-span-7 redwood-card overflow-hidden">
          <div className="p-4 bg-stone-50 border-b border-stone-200 flex items-center justify-between">
            <span className="text-xs font-bold text-stone-800">Purchase Orders Directory</span>
            <span className="text-[11px] text-stone-500 font-mono">Buyer: David Miller</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-stone-100 text-stone-700 font-bold border-b border-stone-200">
                  <th className="p-3 font-mono">PO Number</th>
                  <th className="p-3 font-mono">Supplier</th>
                  <th className="p-3 font-mono">Creation Date</th>
                  <th className="p-3 font-mono">Total Amount</th>
                  <th className="p-3 font-mono">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 font-mono">
                {pos.map((p) => (
                  <tr
                    key={p.poHeaderId}
                    onClick={() => setSelectedPoId(p.poHeaderId)}
                    className={`cursor-pointer transition-colors ${
                      selectedPoId === p.poHeaderId ? 'bg-purple-50/80 border-l-4 border-purple-600' : 'hover:bg-stone-50'
                    }`}
                  >
                    <td className="p-3 font-bold text-purple-900">{p.poHeaderId}</td>
                    <td className="p-3 text-stone-600">{p.supplier}</td>
                    <td className="p-3 text-stone-500">{p.creationDate}</td>
                    <td className="p-3 font-bold text-stone-900">${p.totalAmount.toFixed(2)}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        p.status === 'OPEN' ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-700'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Requisition Converter & PO Lines */}
        <div className="lg:col-span-5 space-y-5">
          
          {/* PO Details Panel */}
          {selectedPo && (
            <div className="redwood-card p-5 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <h3 className="font-bold text-stone-900 text-sm">PO Lines: {selectedPo.poHeaderId}</h3>
                <span className="font-mono text-xs text-purple-800 font-bold">${selectedPo.totalAmount.toFixed(2)} USD</span>
              </div>

              <div className="space-y-2">
                {selectedPo.lines.map((l) => (
                  <div key={l.lineNum} className="p-3 bg-stone-50 rounded border border-stone-200 text-xs space-y-1">
                    <div className="flex justify-between font-semibold text-stone-800">
                      <span>Line {l.lineNum}: {l.itemDescription}</span>
                      <span>${l.lineAmount.toFixed(2)}</span>
                    </div>
                    <div className="text-[11px] text-stone-500 font-mono">
                      Qty: {l.quantity} &times; ${l.unitPrice.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick Create Requisition */}
          <div className="redwood-card p-5 space-y-4">
            <h3 className="text-xs font-bold text-stone-800 flex items-center gap-1.5 uppercase tracking-wider">
              <ShoppingCart className="w-4 h-4 text-purple-600" />
              Requisition-to-PO Auto Converter
            </h3>

            <form onSubmit={handleConvertReqToPo} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Item Description *</label>
                <input
                  type="text"
                  required
                  value={reqDescription}
                  onChange={(e) => setReqDescription(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded px-2.5 py-1.5 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Supplier</label>
                  <select
                    value={reqSupplier}
                    onChange={(e) => setReqSupplier(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded px-2 py-1.5"
                  >
                    <option value="Acme Global Supplies LLC">Acme Global Supplies LLC</option>
                    <option value="TechSolutions Cloud Corp">TechSolutions Cloud Corp</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Estimated Amount ($)</label>
                  <input
                    type="number"
                    value={reqAmount}
                    onChange={(e) => setReqAmount(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded px-2.5 py-1.5 font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded text-xs shadow transition-colors"
              >
                Approve Requisition & Auto-Generate Purchase Order
              </button>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
}
