
import React from 'react';
import { MapPin, Search, Filter, Calendar, Clock, ArrowRight, MoreHorizontal, ArrowDown } from 'lucide-react';
import { MOCK_TRIPS } from '../constants';
import { UserRole } from '../types';

interface TripsLogisticsProps {
  role?: UserRole;
}

const TripsLogistics: React.FC<TripsLogisticsProps> = ({ role = 'OWNER' }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Logistics & Route Planning</h2>
          <p className="text-sm text-slate-500">Live trip tracking and scheduling system.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-all">
            <Calendar size={18} />
            <span className="hidden xs:inline">Schedule</span>
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-all">
            Dispatch Now
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center justify-between md:justify-start gap-4">
            <h3 className="font-bold text-slate-800">Active Shipments</h3>
            <div className="flex bg-slate-100 p-1 rounded-lg">
              <button className="px-3 py-1 bg-white rounded-md text-[10px] sm:text-xs font-bold text-indigo-600 shadow-sm">Real-time</button>
              <button className="px-3 py-1 text-[10px] sm:text-xs font-bold text-slate-500 hover:text-slate-700">History</button>
            </div>
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
            <input type="text" placeholder="Search trips..." className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none" />
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {MOCK_TRIPS.map(trip => (
            <div key={trip.id} className="p-4 sm:p-6 hover:bg-slate-50/50 transition-all">
              <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
                {/* Trip ID & Truck */}
                <div className="flex items-center justify-between lg:justify-start lg:gap-6 lg:min-w-[120px]">
                  <div>
                    <span className="block text-[10px] font-black text-slate-400 uppercase">Trip ID</span>
                    <span className="font-bold text-slate-900 text-sm sm:text-base">#{trip.id.split('-')[1]}</span>
                  </div>
                  <div className="text-right lg:text-left">
                    <span className="block text-[10px] font-black text-slate-400 uppercase">Vehicle</span>
                    <span className="font-bold text-indigo-600 text-sm">{trip.truck}</span>
                  </div>
                </div>
                
                {/* Route Visualization */}
                <div className="flex-1 flex flex-col xs:flex-row items-center justify-between gap-2 xs:gap-4 py-2 lg:py-0 border-y lg:border-none border-slate-50">
                  <div className="w-full xs:w-auto text-left">
                    <p className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">Origin</p>
                    <p className="text-sm font-bold text-slate-800">{trip.origin}</p>
                  </div>
                  
                  <div className="flex-1 flex xs:flex-col items-center justify-center relative w-full xs:w-auto py-2 xs:py-0">
                    <div className="hidden xs:block w-full border-t-2 border-dashed border-slate-200 relative top-2"></div>
                    <div className="xs:hidden h-8 border-l-2 border-dashed border-slate-200 relative left-0"></div>
                    <div className="bg-white p-1 rounded-full border border-slate-200 z-10 absolute">
                      <ArrowRight size={14} className="text-slate-400 hidden xs:block" />
                      <ArrowDown size={14} className="text-slate-400 xs:hidden" />
                    </div>
                  </div>

                  <div className="w-full xs:w-auto text-right">
                    <p className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">Destination</p>
                    <p className="text-sm font-bold text-slate-800">{trip.destination}</p>
                  </div>
                </div>

                {/* Status & ETA */}
                <div className="flex items-center justify-between lg:justify-end gap-3 sm:gap-4">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-100">
                    <Clock size={16} className="text-indigo-500 shrink-0" />
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">ETA</p>
                      <p className="text-xs font-bold text-slate-800">{trip.eta}</p>
                    </div>
                  </div>
                  <div className={`px-4 py-1.5 rounded-xl text-center border min-w-[90px] ${
                    trip.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                    trip.status === 'In Progress' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                    'bg-slate-50 text-slate-500 border-slate-100'
                  }`}>
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Status</p>
                    <p className="text-xs font-black">{trip.status}</p>
                  </div>
                  <button className="hidden sm:block p-2 text-slate-300 hover:text-slate-600">
                    <MoreHorizontal size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TripsLogistics;
