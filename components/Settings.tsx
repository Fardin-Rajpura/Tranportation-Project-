
import React from 'react';
import { User, Shield, Bell, Building, Smartphone, Globe, Save, ChevronRight } from 'lucide-react';
import { UserRole } from '../types';

interface SettingsProps {
  role?: UserRole;
}

const Settings: React.FC<SettingsProps> = ({ role = 'OWNER' }) => {
  const [activeTab, setActiveTab] = React.useState('company');

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">System Settings</h2>
          <p className="text-sm text-slate-500 font-medium">Manage your organization's global configuration and security.</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 transition-all active:scale-95">
          <Save size={18} />
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-3">
          <SettingsTab icon={User} label="My Profile" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
          <SettingsTab icon={Building} label="Company Profile" active={activeTab === 'company'} onClick={() => setActiveTab('company')} />
          {role === 'OWNER' && <SettingsTab icon={Shield} label="Security & Access" active={activeTab === 'security'} onClick={() => setActiveTab('security')} />}
          <SettingsTab icon={Bell} label="Notification Rules" active={activeTab === 'notifications'} onClick={() => setActiveTab('notifications')} />
          <SettingsTab icon={Globe} label="Region & Compliance" active={activeTab === 'region'} onClick={() => setActiveTab('region')} />
        </div>

        <div className="md:col-span-2 space-y-8">
          {activeTab === 'profile' && (
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8 border-b-4 border-b-slate-100">
              <h3 className="font-black text-slate-800 flex items-center gap-3 text-lg">
                <User size={22} className="text-indigo-500" />
                Personal Information
              </h3>
              <div className="grid grid-cols-1 gap-6">
                <div className="flex items-center gap-6 mb-4">
                  <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center text-3xl text-indigo-600 font-black border-4 border-white shadow-lg">
                    J
                  </div>
                  <div>
                    <button className="px-4 py-2 bg-slate-900 text-white text-xs font-black rounded-xl hover:bg-slate-800 transition-all uppercase tracking-widest">
                      Change Photo
                    </button>
                    <p className="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-widest">JPG, PNG or GIF. Max size 2MB.</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <InputField label="Full Name" value="John Doe" />
                  <InputField label="Job Title" value="Logistics Director" />
                </div>
                <InputField label="Email Address" value="john.doe@nexusvault.com" />
                <div className="grid grid-cols-2 gap-6">
                  <InputField label="Phone Number" value="+1 (555) 123-4567" />
                  <InputField label="Employee ID" value="EMP-9902" disabled />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'company' && (
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8 border-b-4 border-b-slate-100">
              <h3 className="font-black text-slate-800 flex items-center gap-3 text-lg">
                <Building size={22} className="text-indigo-500" />
                Organizational Details
              </h3>
              <div className="grid grid-cols-1 gap-6">
                <InputField label="Registered Company Name" value="Nexus Logistics Global Ltd." disabled={role === 'MANAGER'} />
                <div className="grid grid-cols-2 gap-6">
                  <InputField label="Industry Type" value="Petroleum & Chemicals" disabled={role === 'MANAGER'} />
                  <InputField label="Operating License #" value="TX-992-B8" disabled={role === 'MANAGER'} />
                </div>
                <InputField label="Primary Depot Address" value="722 Industrial Pkwy, Houston, TX" disabled={role === 'MANAGER'} />
              </div>
              {role === 'MANAGER' && (
                <p className="text-[10px] font-bold text-amber-600 bg-amber-50 p-3 rounded-xl border border-amber-100">
                  Notice: Organizational details are read-only for Managers. Contact an Owner to update.
                </p>
              )}
            </div>
          )}

          {activeTab === 'security' && (
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8 border-b-4 border-b-slate-100">
              <h3 className="font-black text-slate-800 flex items-center gap-3 text-lg">
                <Shield size={22} className="text-emerald-500" />
                Security Protocol
              </h3>
              <div className="space-y-2">
                <ToggleItem 
                  title="Two-Factor Authentication (2FA)" 
                  description="Require mobile OTP for all manager and owner logins." 
                  enabled={true} 
                  disabled={role === 'MANAGER'}
                />
                <ToggleItem 
                  title="GPS Tamper Alerts" 
                  description="Notify owners if a truck's GPS signal is lost for > 5 minutes." 
                  enabled={true} 
                  disabled={role === 'MANAGER'}
                />
                <ToggleItem 
                  title="Automatic Session Timeout" 
                  description="Sign out inactive users after 30 minutes." 
                  enabled={false} 
                  disabled={role === 'MANAGER'}
                />
              </div>
            </div>
          )}

          {(activeTab === 'notifications' || activeTab === 'region') && (
            <div className="bg-white p-12 rounded-[2.5rem] border border-slate-200 shadow-sm text-center space-y-4">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
                <Settings size={32} />
              </div>
              <h3 className="font-black text-slate-800">Advanced Configuration</h3>
              <p className="text-sm text-slate-500 font-medium max-w-xs mx-auto">This section is currently being updated with new enterprise features.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const SettingsTab = ({ icon: Icon, label, active = false, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all border group ${
      active ? 'bg-indigo-600 text-white font-black shadow-lg shadow-indigo-600/20 border-indigo-600' : 'text-slate-500 hover:bg-slate-50 border-transparent hover:border-slate-100'
    }`}
  >
    <div className="flex items-center gap-4">
      <Icon size={20} className={active ? 'text-white' : 'text-slate-400 group-hover:text-indigo-500'} />
      <span className="text-sm uppercase tracking-widest font-black">{label}</span>
    </div>
    <ChevronRight size={16} className={active ? 'opacity-100' : 'opacity-0'} />
  </button>
);

const InputField = ({ label, value, disabled }: any) => (
  <div>
    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{label}</label>
    <input 
      type="text" 
      defaultValue={value} 
      disabled={disabled}
      className={`w-full p-4 border rounded-2xl text-sm font-bold focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all ${
        disabled ? 'bg-slate-50 border-slate-100 text-slate-500 cursor-not-allowed' : 'bg-slate-50/50 border-slate-200 text-slate-900 focus:border-indigo-500'
      }`} 
    />
  </div>
);

const ToggleItem = ({ title, description, enabled, disabled }: any) => (
  <div className={`flex items-center justify-between p-4 rounded-2xl transition-all ${disabled ? 'opacity-60 grayscale' : 'hover:bg-slate-50 cursor-pointer'}`}>
    <div className="flex-1 pr-6">
      <p className="text-sm font-black text-slate-800 tracking-tight">{title}</p>
      <p className="text-xs text-slate-500 font-medium leading-relaxed">{description}</p>
    </div>
    <button 
      disabled={disabled}
      className={`w-14 h-8 rounded-full relative transition-all shadow-inner ${enabled ? 'bg-indigo-600' : 'bg-slate-200'}`}
    >
      <div className={`absolute top-1.5 w-5 h-5 bg-white rounded-full shadow-md transition-all ${enabled ? 'right-1.5' : 'left-1.5'}`} />
    </button>
  </div>
);

export default Settings;
