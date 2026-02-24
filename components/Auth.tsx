
import React from 'react';
import { User, UserRole } from '../types';
import { LOGO } from '../constants';
import { Mail, Lock, Building, User as UserIcon, ShieldCheck, ChevronRight, Smartphone } from 'lucide-react';

interface AuthProps {
  onLogin: (user: User) => void;
}

type AuthStep = 'LOGIN' | 'REGISTER' | 'OTP' | 'SUCCESS';

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [step, setStep] = React.useState<AuthStep>('LOGIN');
  const [role, setRole] = React.useState<UserRole>('OWNER');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      id: 'U-001',
      name: role === 'DRIVER' ? 'John Driver' : role === 'MANAGER' ? 'Mike Manager' : 'Alexander Owner',
      email: 'alexander@nexusvault.com',
      role: role,
      company: 'Nexus Logistics Global',
    });
  };

  const renderLogin = () => (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
      <div className="bg-slate-900 p-8 text-white flex items-center gap-4">
        {LOGO}
        <div>
           <h2 className="text-2xl font-black tracking-tight">NEXUS<span className="text-indigo-400">VAULT</span></h2>
           <p className="text-indigo-200/60 text-xs font-bold uppercase tracking-widest">Enterprise TSMS</p>
        </div>
      </div>
      
      <div className="p-8">
        <h3 className="text-xl font-bold text-slate-900 mb-1">Welcome Back</h3>
        <p className="text-slate-500 text-sm mb-6">Enter your credentials to access the vault.</p>

        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Access Role</label>
            <div className="grid grid-cols-3 gap-2">
              {(['OWNER', 'MANAGER', 'DRIVER'] as UserRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`py-2 text-[10px] font-bold rounded-lg transition-all border ${
                    role === r ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'bg-slate-50 border-slate-200 text-slate-400 hover:border-indigo-300'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <Mail className="absolute left-3 top-3.5 text-slate-400" size={18} />
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-slate-400" size={18} />
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              required
            />
          </div>

          <div className="flex justify-between items-center text-xs">
            <label className="flex items-center gap-2 cursor-pointer text-slate-500 font-medium">
              <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
              Remember Me
            </label>
            <a href="#" className="text-indigo-600 font-bold hover:underline">Forgot Password?</a>
          </div>

          <button 
            type="submit" 
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 group"
          >
            Authorize Access
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-slate-500 text-sm">
            Don't have an account? {' '}
            <button onClick={() => setStep('REGISTER')} className="text-indigo-600 font-bold hover:underline">Create New Organization</button>
          </p>
        </div>
      </div>
    </div>
  );

  const renderRegister = () => (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
      <div className="bg-slate-900 p-8 text-white flex items-center gap-4">
        {LOGO}
        <h2 className="text-xl font-black">Join Nexus Vault</h2>
      </div>
      <div className="p-8 space-y-4">
        <h3 className="text-xl font-bold text-slate-900">Organization Setup</h3>
        <div className="grid grid-cols-1 gap-4">
           <div className="relative">
              <Building className="absolute left-3 top-3.5 text-slate-400" size={18} />
              <input type="text" placeholder="Company Name" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
           </div>
           <div className="relative">
              <UserIcon className="absolute left-3 top-3.5 text-slate-400" size={18} />
              <input type="text" placeholder="Full Name" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
           </div>
           <div className="relative">
              <Smartphone className="absolute left-3 top-3.5 text-slate-400" size={18} />
              <input type="tel" placeholder="Mobile Number" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
           </div>
           <div className="relative">
              <Lock className="absolute left-3 top-3.5 text-slate-400" size={18} />
              <input type="password" placeholder="Password" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
           </div>
        </div>
        <button 
          onClick={() => setStep('OTP')}
          className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20"
        >
          Proceed to Verification
        </button>
        <button onClick={() => setStep('LOGIN')} className="w-full text-slate-500 text-sm font-medium">Back to Login</button>
      </div>
    </div>
  );

  const renderOTP = () => (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 p-8 text-center space-y-6">
       <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <ShieldCheck size={32} />
       </div>
       <h3 className="text-2xl font-bold text-slate-900">Verify Identity</h3>
       <p className="text-slate-500 text-sm">We've sent a 6-digit code to your mobile device.</p>
       <div className="flex justify-center gap-2">
          {[1,2,3,4,5,6].map(i => (
            <input key={i} type="text" maxLength={1} className="w-12 h-14 bg-slate-50 border border-slate-200 rounded-xl text-center text-xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none" />
          ))}
       </div>
       <button 
        onClick={() => setStep('SUCCESS')}
        className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold transition-all hover:bg-slate-800"
       >
          Confirm Code
       </button>
       <p className="text-xs text-slate-400">Didn't receive it? <button className="text-indigo-600 font-bold">Resend in 00:54</button></p>
    </div>
  );

  const renderSuccess = () => (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 p-10 text-center space-y-6">
       <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
          <ShieldCheck size={40} />
       </div>
       <h3 className="text-2xl font-black text-slate-900">Success!</h3>
       <p className="text-slate-500 text-sm">Your organization vault is ready. You can now manage your fleet and storage securely.</p>
       <button 
        onClick={() => setStep('LOGIN')}
        className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold transition-all hover:bg-emerald-700 shadow-xl shadow-emerald-600/20"
       >
          Get Started
       </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-slate-50 to-slate-50">
      {step === 'LOGIN' && renderLogin()}
      {step === 'REGISTER' && renderRegister()}
      {step === 'OTP' && renderOTP()}
      {step === 'SUCCESS' && renderSuccess()}
    </div>
  );
};

export default Auth;
