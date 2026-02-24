
import React from 'react';
import { Truck as TruckIcon, Search, Filter, Plus, MoreVertical, Gauge } from 'lucide-react';
import { MOCK_TRUCKS } from '../constants';
import { UserRole } from '../types';

interface TrucksManagementProps {
  role?: UserRole;
}

const TrucksManagement: React.FC<TrucksManagementProps> = ({ role = 'OWNER' }) => {
  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Fleet Management</h2>
          <p className="text-sm text-slate-500 font-medium">Monitor and manage all vehicles in your logistics network.</p>
        </div>
        {role === 'OWNER' && (
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 transition-all active:scale-95">
            <Plus size={18} />
            Add New Vehicle
          </button>
        )}
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden border-b-4 border-b-slate-100">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between flex-wrap gap-4 bg-slate-50/30">
          <div className="flex gap-2">
            <span className="px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100">All Trucks (48)</span>
            <span className="px-4 py-1.5 bg-white text-slate-500 rounded-full text-[10px] font-black uppercase tracking-widest border border-slate-100">Active (42)</span>
            <span className="px-4 py-1.5 bg-white text-slate-500 rounded-full text-[10px] font-black uppercase tracking-widest border border-slate-100">Maint (6)</span>
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search by Plate/Model..." 
                className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64 shadow-sm transition-all" 
              />
            </div>
            <button className="p-2.5 bg-white border border-slate-200 rounded-2xl text-slate-500 hover:bg-slate-50 transition-all"><Filter size={20} /></button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
                <th className="px-8 py-5">Vehicle Info</th>
                <th className="px-8 py-5">Current Driver</th>
                <th className="px-8 py-5">Energy / Health</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_TRUCKS.map(truck => (
                <tr key={truck.id} className="hover:bg-slate-50/80 transition-all group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-slate-100 rounded-2xl text-slate-600 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                        <TruckIcon size={22} />
                      </div>
                      <div>
                        <p className="font-black text-slate-900 text-base">{truck.plate}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{truck.model}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-indigo-50 border border-indigo-100 rounded-full flex items-center justify-center text-[10px] font-black text-indigo-600 uppercase">
                        {truck.driver.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-slate-700">{truck.driver}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="space-y-2 max-w-[140px]">
                      <div className="flex justify-between text-[10px] font-black tracking-widest">
                        <span className="text-slate-400">FUEL LEVEL</span>
                        <span className={truck.fuelLevel < 20 ? 'text-red-500' : 'text-indigo-600'}>{truck.fuelLevel}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-100 shadow-inner">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ${
                            truck.fuelLevel < 20 ? 'bg-red-500' : truck.fuelLevel < 50 ? 'bg-amber-500' : 'bg-indigo-600'
                          }`}
                          style={{ width: `${truck.fuelLevel}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider border shadow-sm ${
                      truck.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                      truck.status === 'In Maintenance' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                      'bg-slate-100 text-slate-500 border-slate-200'
                    }`}>
                      {truck.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                      <MoreVertical size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TrucksManagement;
