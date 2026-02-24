
import React from 'react';
import { Users, Search, Filter, Plus, Phone, Mail, Award, CheckCircle2 } from 'lucide-react';
import { UserRole } from '../types';

// Add props interface to accept role
interface DriversManagementProps {
  role?: UserRole;
}

const DRIVERS = [
  { id: 'D-001', name: 'John Doe', trips: 142, rating: 4.8, status: 'On Trip', assigned: 'NY-4492' },
  { id: 'D-002', name: 'Sarah Connor', trips: 89, rating: 4.9, status: 'Resting', assigned: 'CA-1022' },
  { id: 'D-003', name: 'Peter Parker', trips: 56, rating: 4.7, status: 'On Trip', assigned: 'FL-3301' },
  { id: 'D-004', name: 'Mike Ross', trips: 212, rating: 4.9, status: 'On Leave', assigned: 'N/A' },
];

// Update component to accept role prop
const DriversManagement: React.FC<DriversManagementProps> = ({ role = 'OWNER' }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Drivers Directory</h2>
          <p className="text-sm text-slate-500">Manage crew assignments, ratings, and performance.</p>
        </div>
        {/* Only show Register button for Owner role to maintain consistency with other management views */}
        {role === 'OWNER' && (
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-all">
            <Plus size={18} />
            Register New Driver
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between flex-wrap gap-4">
          <h3 className="font-bold text-slate-800">Operational Crew</h3>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
              <input type="text" placeholder="Search by name/ID..." className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none w-64" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-100">
          {DRIVERS.map(driver => (
            <div key={driver.id} className="bg-white p-6 hover:bg-slate-50 transition-colors">
              <div className="flex justify-between items-start mb-4">
                 <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-lg border-2 border-white shadow-sm">
                   {driver.name.charAt(0)}
                 </div>
                 <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                   driver.status === 'On Trip' ? 'bg-blue-50 text-blue-600' :
                   driver.status === 'Resting' ? 'bg-emerald-50 text-emerald-600' :
                   'bg-slate-50 text-slate-500'
                 }`}>
                   {driver.status}
                 </span>
              </div>
              
              <h4 className="font-bold text-slate-900">{driver.name}</h4>
              <p className="text-xs text-slate-400 mb-4">Driver ID: {driver.id}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Trips Done</p>
                  <p className="text-sm font-bold text-slate-700">{driver.trips}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Rating</p>
                  <div className="flex items-center gap-1">
                    <Award size={14} className="text-amber-500" />
                    <span className="text-sm font-bold text-slate-700">{driver.rating}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-50 flex gap-2">
                <button className="flex-1 p-2 bg-slate-50 text-slate-500 rounded-lg hover:bg-slate-100 transition-colors">
                  <Phone size={16} className="mx-auto" />
                </button>
                <button className="flex-1 p-2 bg-slate-50 text-slate-500 rounded-lg hover:bg-slate-100 transition-colors">
                  <Mail size={16} className="mx-auto" />
                </button>
                <button className="flex-1 p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors">
                  <CheckCircle2 size={16} className="mx-auto" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DriversManagement;
