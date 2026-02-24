
import React from 'react';
import { TrendingUp, DollarSign, Download, PieChart, ArrowUpRight, ArrowDownRight, Briefcase } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Week 1', revenue: 14500, expenses: 9800 },
  { name: 'Week 2', revenue: 18200, expenses: 11200 },
  { name: 'Week 3', revenue: 16100, expenses: 10400 },
  { name: 'Week 4', revenue: 21500, expenses: 12900 },
];

const Financials: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Financial Performance</h2>
          <p className="text-sm text-slate-500">Real-time profit & loss analytics for your operations.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-all">
            <Download size={18} />
            <span className="hidden xs:inline">Report</span>
            <span className="xs:hidden">PDF</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <FinancialCard 
          title="Gross Profit (MTD)" 
          value="$84,220" 
          trend="12.4%" 
          trendUp={true} 
          icon={DollarSign} 
          color="emerald" 
        />
        <FinancialCard 
          title="Revenue (MTD)" 
          value="$212,500" 
          trend="8.1%" 
          trendUp={true} 
          icon={TrendingUp} 
          color="indigo" 
        />
        <FinancialCard 
          title="Operational Costs" 
          value="$128,280" 
          trend="2.3%" 
          trendUp={false} 
          icon={Briefcase} 
          color="red" 
        />
      </div>

      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-6">Revenue vs Expenses (Monthly)</h3>
        <div className="h-64 sm:h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} fillOpacity={0.1} fill="#6366f1" />
              <Area type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={3} fillOpacity={0.05} fill="#ef4444" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const FinancialCard = ({ title, value, trend, trendUp, icon: Icon, color }: any) => {
  const colorClasses: any = {
    emerald: 'bg-emerald-50 text-emerald-600',
    indigo: 'bg-indigo-50 text-indigo-600',
    red: 'bg-red-50 text-red-600'
  };

  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          <Icon size={20} />
        </div>
        <span className={`flex items-center text-xs font-bold ${trendUp ? 'text-emerald-600' : 'text-red-600'}`}>
          {trendUp ? <ArrowUpRight size={14} className="mr-0.5" /> : <ArrowDownRight size={14} className="mr-0.5" />}
          {trend}
        </span>
      </div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{title}</p>
      <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">{value}</h3>
    </div>
  );
};

export default Financials;
