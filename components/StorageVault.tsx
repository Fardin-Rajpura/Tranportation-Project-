
import React, { useState } from 'react';
import { Database, Plus, Search, Filter, ArrowUp, ArrowDown, Download, AlertCircle, RefreshCcw } from 'lucide-react';
import { MOCK_TANKS } from '../constants';
import { UserRole } from '../types';

interface StorageVaultProps {
  role?: UserRole;
}

const StorageVault: React.FC<StorageVaultProps> = ({ role = 'OWNER' }) => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Storage Vault Inventory</h2>
          <p className="text-sm text-slate-500 font-medium">Real-time capacity tracking across all active depots.</p>
        </div>
        <div className="flex gap-2">
          {role === 'OWNER' && (
            <button className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 transition-all active:scale-95">
              <Plus size={18} />
              Provision New Tank
            </button>
          )}
          {role === 'MANAGER' && (
            <button className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-2xl text-sm font-bold hover:bg-slate-800 shadow-lg shadow-slate-900/20 transition-all active:scale-95">
              <RefreshCcw size={18} />
              Re-sync Gauges
            </button>
          )}
          <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-2xl text-sm font-bold hover:bg-slate-50 transition-all border-b-4 border-b-slate-100">
            <Download size={18} />
            Export
          </button>
        </div>
      </div>

      {/* Tank Grid Visualization */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {MOCK_TANKS.map(tank => (
          <div key={tank.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col hover:shadow-xl hover:border-indigo-100 transition-all group">
            <div className="p-5 border-b border-slate-50 flex justify-between items-start">
              <div>
                <h4 className="font-black text-slate-800 text-sm group-hover:text-indigo-600 transition-colors">{tank.name}</h4>
                <p className="text-[10px] text-slate-400 font-bold tracking-widest">ID: {tank.id}</p>
              </div>
              <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                tank.status === 'Normal' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                tank.status === 'Low' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                'bg-red-50 text-red-600 border border-red-100'
              }`}>
                {tank.status}
              </span>
            </div>
            
            <div className="p-8 flex-1 flex flex-col items-center justify-center space-y-6">
              {/* Tank Visual Component */}
              <div className="relative w-28 h-44 border-[6px] border-slate-800 rounded-[2rem] bg-slate-50 overflow-hidden shadow-inner group-hover:scale-105 transition-transform">
                <div 
                  className={`absolute bottom-0 left-0 right-0 transition-all duration-1000 shadow-[0_0_20px_rgba(0,0,0,0.1)] ${
                    tank.status === 'Critical' ? 'bg-gradient-to-t from-red-600 to-red-400' : 
                    tank.status === 'Low' ? 'bg-gradient-to-t from-amber-500 to-amber-300' : 
                    'bg-gradient-to-t from-indigo-600 to-indigo-400'
                  }`}
                  style={{ height: `${(tank.currentLevel/tank.capacity)*100}%` }}
                >
                   {/* Wave simulation */}
                   <div className="absolute -top-3 left-0 right-0 h-6 opacity-40 bg-white/30 rounded-full animate-pulse blur-sm"></div>
                   <div className="absolute top-1/2 left-0 right-0 flex justify-center opacity-20">
                      <div className="w-1 h-12 bg-white rounded-full"></div>
                   </div>
                </div>
                {/* Gauge Markers */}
                <div className="absolute inset-0 flex flex-col justify-between py-6 px-1 opacity-20 pointer-events-none">
                   {[...Array(5)].map((_, i) => <div key={i} className="w-full h-px bg-slate-900"></div>)}
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-3xl font-black text-slate-900 leading-none">{(tank.currentLevel / 1000).toLocaleString()}k</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Liters (ACTUAL)</p>
                <div className="mt-3 flex items-center justify-center gap-2 text-[10px] font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                   <span>CAPACITY:</span>
                   <span className="text-slate-900">{(tank.capacity / 1000)}k L</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50/80 p-5 grid grid-cols-2 divide-x divide-slate-200 border-t border-slate-100">
              <div className="text-center pr-2">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Material</p>
                <p className="text-xs font-black text-slate-800 truncate px-1">{tank.material}</p>
              </div>
              <div className="text-center pl-2">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Valuation</p>
                <p className="text-xs font-black text-indigo-600">${tank.pricePerLiter}/L</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden border-b-4 border-b-slate-100">
        <div className="p-6 border-b border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/30">
          <div>
            <h3 className="font-black text-slate-900 tracking-tight">Vault Transaction Ledger</h3>
            <p className="text-xs text-slate-500 font-medium">Detailed historical logs of fluid movement.</p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-initial">
              <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search logs..." 
                className="pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-64 transition-all" 
              />
            </div>
            <button className="p-2.5 bg-white border border-slate-200 rounded-2xl text-slate-500 hover:bg-slate-50 transition-all"><Filter size={20} /></button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
                <th className="px-8 py-5">Timestamp</th>
                <th className="px-8 py-5">Vector</th>
                <th className="px-8 py-5">Unit</th>
                <th className="px-8 py-5">Net Vol</th>
                <th className="px-8 py-5">Operator</th>
                <th className="px-8 py-5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              <LogTableRow time="2023-11-20 14:22" action="INBOUND" tank="TANK-A1" quantity="+5,000 L" op="John M." status="COMPLETED" type="in" />
              <LogTableRow time="2023-11-20 12:45" action="OUTBOUND" tank="TANK-B2" quantity="-1,200 L" op="Sarah P." status="IN_TRANSIT" type="out" />
              <LogTableRow time="2023-11-20 09:10" action="LOAD_REFILL" tank="TANK-D4" quantity="+12,000 L" op="System" status="COMPLETED" type="in" />
              <LogTableRow time="2023-11-19 23:55" action="DRAIN" tank="TANK-C3" quantity="-450 L" op="Dave L." status="COMPLETED" type="out" />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const LogTableRow = ({ time, action, tank, quantity, op, status, type }: any) => (
  <tr className="hover:bg-slate-50/80 transition-all group">
    <td className="px-8 py-5 text-slate-500 font-bold tabular-nums">{time}</td>
    <td className="px-8 py-5">
      <span className={`flex items-center gap-2 font-black text-xs ${type === 'in' ? 'text-emerald-600' : 'text-amber-600'}`}>
        <div className={`p-1 rounded-md ${type === 'in' ? 'bg-emerald-50' : 'bg-amber-50'}`}>
          {type === 'in' ? <ArrowUp size={12}/> : <ArrowDown size={12}/>}
        </div>
        {action}
      </span>
    </td>
    <td className="px-8 py-5 text-slate-900 font-black">{tank}</td>
    <td className="px-8 py-5 font-black text-slate-800 tabular-nums">{quantity}</td>
    <td className="px-8 py-5 font-medium text-slate-500">{op}</td>
    <td className="px-8 py-5 text-right">
      <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest ${
        status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-blue-50 text-blue-600 border border-blue-100'
      }`}>
        {status}
      </span>
    </td>
  </tr>
);

export default StorageVault;
