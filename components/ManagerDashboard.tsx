
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  ClipboardCheck, 
  Truck, 
  Droplets, 
  AlertCircle, 
  ChevronRight, 
  CheckCircle, 
  XCircle,
  FileText,
  Bell,
  Eye,
  Camera,
  MapPin,
  ShieldCheck
} from 'lucide-react';
import { MOCK_TRIPS, MOCK_TANKS } from '../constants';

const ManagerDashboard: React.FC = () => {
  const [approvals, setApprovals] = useState([
    { 
      id: 1, 
      type: 'LOAD_VERIFY',
      title: "Load Verification: #TRIP-400", 
      user: "John Driver", 
      detail: "32,500L Premium Diesel", 
      time: "1m ago", 
      truck: "NY-4492",
      location: "Houston Port Terminal 4",
      status: 'pending' 
    },
    { 
      id: 2, 
      type: 'TRIP_COMPLETE',
      title: "Trip Completion - TRIP-402", 
      user: "Peter Parker", 
      detail: "Bayonne to Newark", 
      time: "2h ago", 
      status: 'pending' 
    },
    { 
      id: 3, 
      type: 'EXPENSE',
      title: "Expense Reimbursement", 
      user: "Sarah Connor", 
      detail: "Toll Fees - $45.20", 
      time: "5h ago", 
      status: 'pending' 
    },
  ]);

  const [refillRequested, setRefillRequested] = useState<string | null>(null);
  const [selectedLoadRequest, setSelectedLoadRequest] = useState<any>(null);

  const handleApproval = (id: number, action: 'accept' | 'reject') => {
    setApprovals(prev => prev.filter(item => item.id !== id));
    setSelectedLoadRequest(null);
    alert(`Request ${action === 'accept' ? 'Approved' : 'Rejected'} successfully.`);
  };

  const handleRefill = (tankId: string) => {
    setRefillRequested(tankId);
    setTimeout(() => setRefillRequested(null), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Load Request Detail Modal Overlay */}
      {selectedLoadRequest && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
           <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in duration-300">
              <div className="bg-indigo-600 p-6 text-white flex justify-between items-center">
                 <div className="flex items-center gap-3">
                    <ShieldCheck size={24} />
                    <h3 className="font-black text-lg">Load Verification Review</h3>
                 </div>
                 <button onClick={() => setSelectedLoadRequest(null)} className="p-1 hover:bg-white/20 rounded-lg">
                    <XCircle size={24} />
                 </button>
              </div>
              <div className="p-6 space-y-6">
                 <div className="grid grid-cols-2 gap-6">
                    <div>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Driver</p>
                       <p className="font-bold text-slate-800">{selectedLoadRequest.user}</p>
                    </div>
                    <div>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Truck</p>
                       <p className="font-bold text-slate-800">{selectedLoadRequest.truck}</p>
                    </div>
                    <div className="col-span-2">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Material & Quantity</p>
                       <p className="text-xl font-black text-indigo-600">{selectedLoadRequest.detail}</p>
                    </div>
                    <div className="col-span-2 flex items-center gap-2">
                       <MapPin size={14} className="text-slate-400" />
                       <p className="text-xs font-bold text-slate-500">{selectedLoadRequest.location}</p>
                    </div>
                 </div>

                 <div className="space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Meter Proof Photo</p>
                    <div className="aspect-video bg-slate-100 rounded-3xl border-2 border-slate-200 flex flex-col items-center justify-center relative group overflow-hidden">
                       <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=400" className="absolute inset-0 w-full h-full object-cover opacity-60" alt="meter proof" />
                       <div className="absolute inset-0 bg-indigo-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Eye className="text-white" size={32} />
                       </div>
                       <Camera size={32} className="text-slate-400 relative z-10" />
                       <p className="text-[10px] font-black uppercase text-slate-500 relative z-10 mt-2">Tap to enlarge</p>
                    </div>
                 </div>

                 <div className="flex gap-4">
                    <button 
                      onClick={() => handleApproval(selectedLoadRequest.id, 'reject')}
                      className="flex-1 py-4 bg-slate-50 border border-slate-200 text-red-600 rounded-2xl font-black hover:bg-red-50 transition-all"
                    >
                       Reject
                    </button>
                    <button 
                      onClick={() => handleApproval(selectedLoadRequest.id, 'accept')}
                      className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all"
                    >
                       Authorize Exit
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Operations Control</h2>
          <p className="text-sm text-slate-500 font-medium">Managing assigned routes and facility compliance.</p>
        </div>
        <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
           <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
             <Bell size={18} />
           </div>
           <div className="text-right pr-2 border-r border-slate-100 mr-2">
             <p className="text-[10px] text-slate-400 font-bold uppercase">Assigned Hub</p>
             <p className="text-sm font-bold text-slate-800">Houston Terminal North</p>
           </div>
           <button className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-all">
             Daily Report
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Task Queue */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden border-t-4 border-t-indigo-600">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <ClipboardCheck size={20} className="text-indigo-600" />
                Approval Queue
              </h3>
              <span className="px-3 py-1 bg-amber-100 text-amber-700 text-[10px] font-black rounded-full uppercase tracking-wider">
                {approvals.length} Pending Actions
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {approvals.length > 0 ? (
                approvals.map(item => (
                  <div key={item.id} className="p-5 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg transition-all border ${
                        item.type === 'LOAD_VERIFY' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 'bg-slate-100 text-slate-500 border-slate-200'
                      }`}>
                        {item.type === 'LOAD_VERIFY' ? <Droplets size={24} /> : item.user.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                           <h4 className="text-sm font-black text-slate-800">{item.title}</h4>
                           {item.type === 'LOAD_VERIFY' && (
                             <span className="text-[8px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-black tracking-widest animate-pulse">EXIT LOCKED</span>
                           )}
                        </div>
                        <p className="text-xs text-slate-500 font-medium">{item.detail}</p>
                        <div className="flex items-center gap-2 mt-1">
                           <span className="text-[10px] text-indigo-500 font-bold">{item.user}</span>
                           <span className="text-[10px] text-slate-300">•</span>
                           <span className="text-[10px] text-slate-400 font-medium">{item.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.type === 'LOAD_VERIFY' ? (
                        <button 
                          onClick={() => setSelectedLoadRequest(item)}
                          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-200"
                        >
                           Review & Approve
                        </button>
                      ) : (
                        <>
                          <button 
                            onClick={() => handleApproval(item.id, 'accept')}
                            className="p-2 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-500 hover:text-white transition-all shadow-sm"
                          >
                            <CheckCircle size={18} />
                          </button>
                          <button 
                            onClick={() => handleApproval(item.id, 'reject')}
                            className="p-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
                          >
                            <XCircle size={18} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-10 text-center space-y-2">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
                    <CheckCircle size={32} />
                  </div>
                  <p className="text-slate-500 font-bold">Queue clear. No pending approvals.</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-800 flex items-center gap-2 text-lg">
                <Truck size={20} className="text-indigo-500" />
                Live Hub Status
              </h3>
              <button className="text-xs font-bold text-indigo-600 hover:underline">View All Fleet</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MOCK_TRIPS.map(trip => (
                <div key={trip.id} className="p-5 border border-slate-100 rounded-2xl hover:border-indigo-200 hover:shadow-md transition-all group relative overflow-hidden bg-slate-50/30">
                  <div className="flex justify-between mb-3">
                    <div className="flex items-center gap-2">
                       <span className="text-[10px] font-black bg-slate-900 text-white px-2 py-0.5 rounded-md uppercase tracking-tighter">{trip.truck}</span>
                       <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${
                      trip.status === 'In Progress' ? 'text-blue-600' : 'text-slate-400'
                    }`}>{trip.status}</span>
                  </div>
                  <p className="text-sm font-black text-slate-900 mb-1 leading-tight group-hover:text-indigo-600 transition-colors">{trip.destination}</p>
                  <div className="flex items-center justify-between mt-4">
                     <p className="text-[10px] text-slate-400 font-bold">DRIVER: <span className="text-slate-700 uppercase">{trip.driver}</span></p>
                     <ChevronRight size={14} className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Controls */}
        <div className="space-y-6">
          <div className="bg-slate-900 p-8 rounded-[2rem] shadow-2xl text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-indigo-500/20 transition-all duration-700"></div>
            <h3 className="font-black mb-6 flex items-center gap-3 text-indigo-400 tracking-tight text-lg">
              <Droplets size={22} />
              Vault Health
            </h3>
            <div className="space-y-6">
              {MOCK_TANKS.slice(0, 2).map(tank => (
                <div key={tank.id}>
                  <div className="flex justify-between text-xs mb-2 font-bold uppercase tracking-widest text-slate-400">
                    <span>{tank.name}</span>
                    <span className={tank.status === 'Critical' ? 'text-red-400' : 'text-indigo-400'}>
                      {((tank.currentLevel / tank.capacity) * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(79,70,229,0.5)] ${tank.status === 'Critical' ? 'bg-gradient-to-r from-red-600 to-red-400' : 'bg-gradient-to-r from-indigo-600 to-indigo-400'}`}
                      style={{ width: `${(tank.currentLevel / tank.capacity) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-[10px] text-slate-500 font-medium">Vol: {(tank.currentLevel/1000).toFixed(1)}k L</span>
                    {tank.status === 'Critical' && (
                       <button 
                        onClick={() => handleRefill(tank.id)}
                        disabled={refillRequested === tank.id}
                        className={`text-[10px] font-black uppercase tracking-tighter transition-all ${
                          refillRequested === tank.id ? 'text-emerald-400' : 'text-red-400 hover:text-red-300'
                        }`}
                       >
                         {refillRequested === tank.id ? 'Order Dispatched' : 'Request Refill'}
                       </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-4 bg-indigo-600 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-indigo-500 active:scale-95 transition-all shadow-xl shadow-indigo-600/20">
              Inventory Summary
            </button>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm border-l-8 border-l-amber-500 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl border border-amber-100">
                <AlertCircle size={24} />
              </div>
              <div>
                <h4 className="font-black text-slate-900 text-sm tracking-tight">Compliance Reminder</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">Driver <span className="font-bold text-slate-800">Sarah Connor's</span> safety certification expires in 12 days. System will auto-block if not renewed.</p>
                <div className="flex gap-3 mt-4">
                  <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-700">Manage Record</button>
                  <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Snooze</button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-indigo-600 p-6 rounded-3xl shadow-xl shadow-indigo-600/20 text-white group cursor-pointer hover:bg-indigo-700 transition-all">
             <div className="flex justify-between items-center">
                <div className="space-y-1">
                   <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest opacity-80">Monthly Performance</p>
                   <h4 className="text-lg font-black tracking-tight">Generate Operations PDF</h4>
                </div>
                <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md group-hover:rotate-12 transition-transform">
                   <FileText size={20} />
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
