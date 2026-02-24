
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { TrendingUp, Truck, Database, DollarSign, ArrowUpRight, ArrowDownRight, Clock, AlertTriangle } from 'lucide-react';
import { MOCK_TRIPS, MOCK_TANKS } from '../constants';

const data = [
  { name: 'Mon', revenue: 4000, trips: 24 },
  { name: 'Tue', revenue: 3000, trips: 18 },
  { name: 'Wed', revenue: 5000, trips: 32 },
  { name: 'Thu', revenue: 4500, trips: 28 },
  { name: 'Fri', revenue: 6000, trips: 40 },
  { name: 'Sat', revenue: 3500, trips: 20 },
  { name: 'Sun', revenue: 2000, trips: 12 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard title="Total Trucks" value="48" icon={Truck} trend="+4.2%" trendUp={true} color="blue" />
        <KpiCard title="Active Trips" value="12" icon={Clock} trend="-2.1%" trendUp={false} color="indigo" />
        <KpiCard title="Storage (L)" value="1,240k" icon={Database} trend="+12%" trendUp={true} color="emerald" />
        <KpiCard title="Mo. Revenue" value="$422.5k" icon={DollarSign} trend="+8.4%" trendUp={true} color="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800">Logistics Performance</h3>
            <select className="text-xs font-medium border border-slate-200 rounded-lg px-2 py-1 bg-slate-50 focus:outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Status Map Placeholder */}
        <div className="bg-slate-900 p-6 rounded-2xl shadow-sm relative overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-4 text-white">
            <h3 className="font-bold">Live Fleet Status</h3>
            <span className="flex items-center text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-full">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-2 animate-pulse"></span>
              Live Tracking
            </span>
          </div>
          <div className="flex-1 bg-slate-800 rounded-xl overflow-hidden relative border border-slate-700">
            {/* SVG Map Illustration */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <svg width="100%" height="100%" viewBox="0 0 100 100">
                    <path d="M10,20 Q30,10 50,30 T90,20" fill="none" stroke="white" strokeWidth="0.5"/>
                    <path d="M20,60 Q40,40 60,70 T80,50" fill="none" stroke="white" strokeWidth="0.5"/>
                </svg>
            </div>
            {/* Markers */}
            <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
            <div className="absolute top-1/2 left-2/3 w-3 h-3 bg-amber-500 rounded-full border-2 border-white shadow-[0_0_10px_rgba(245,158,11,0.8)]"></div>
            <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
          </div>
          <div className="mt-4 space-y-3">
             {MOCK_TRIPS.slice(0, 2).map(trip => (
               <div key={trip.id} className="bg-slate-800/50 border border-slate-700 p-3 rounded-lg flex items-center justify-between">
                 <div>
                   <p className="text-xs text-slate-400 font-medium">{trip.truck} - {trip.driver}</p>
                   <p className="text-sm text-white font-bold">{trip.destination}</p>
                 </div>
                 <span className="text-xs text-indigo-400">ETA: {trip.eta}</span>
               </div>
             ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Alerts & Safety */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
           <div className="flex items-center gap-2 mb-4">
             <AlertTriangle className="text-amber-500" size={20} />
             <h3 className="font-bold text-slate-800">Safety & Critical Alerts</h3>
           </div>
           <div className="space-y-4">
             <AlertItem title="Low Storage Level" description="Tank B2 (South Depot) below 15% threshold." type="critical" time="10m ago" />
             <AlertItem title="Speed Threshold Violation" description="Truck T-101 exceeded 90km/h on I-95." type="warning" time="24m ago" />
             <AlertItem title="Maintenance Due" description="Truck T-102 scania scheduled for service." type="info" time="2h ago" />
           </div>
        </div>

        {/* Storage Snapshot */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
           <h3 className="font-bold text-slate-800 mb-4">Storage Inventory Snapshot</h3>
           <div className="space-y-5">
              {MOCK_TANKS.slice(0, 3).map(tank => (
                <div key={tank.id}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-slate-700">{tank.name} <span className="text-xs text-slate-400 ml-1">({tank.material})</span></span>
                    <span className="text-slate-500">{((tank.currentLevel/tank.capacity)*100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${
                        tank.status === 'Critical' ? 'bg-red-500' : tank.status === 'Low' ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${(tank.currentLevel/tank.capacity)*100}%` }}
                    />
                  </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

const KpiCard = ({ title, value, icon: Icon, trend, trendUp, color }: any) => {
  const colorMap: Record<string, string> = {
    blue: 'text-blue-600 bg-blue-50',
    indigo: 'text-indigo-600 bg-indigo-50',
    emerald: 'text-emerald-600 bg-emerald-50',
    amber: 'text-amber-600 bg-amber-50',
  };
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${colorMap[color]}`}>
          <Icon size={24} />
        </div>
        <div className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${trendUp ? 'text-emerald-600 bg-emerald-50' : 'text-red-600 bg-red-50'}`}>
          {trendUp ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
          {trend}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
      </div>
    </div>
  );
};

const AlertItem = ({ title, description, type, time }: any) => {
  const typeMap: any = {
    critical: 'bg-red-50 border-red-100 text-red-700',
    warning: 'bg-amber-50 border-amber-100 text-amber-700',
    info: 'bg-blue-50 border-blue-100 text-blue-700',
  };
  return (
    <div className={`p-4 rounded-xl border ${typeMap[type]} flex justify-between items-start`}>
      <div>
        <h4 className="text-sm font-bold">{title}</h4>
        <p className="text-xs mt-1 opacity-80">{description}</p>
      </div>
      <span className="text-[10px] font-bold uppercase tracking-wider">{time}</span>
    </div>
  );
};

export default Dashboard;
