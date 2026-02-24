
import React, { useState, useEffect } from 'react';
import { 
  Navigation, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Play, 
  AlertCircle, 
  Camera, 
  ChevronRight,
  Database,
  History,
  ShieldCheck,
  Zap,
  Phone,
  FileText,
  User,
  Home,
  HelpCircle,
  Settings as SettingsIcon,
  ShieldAlert,
  XCircle,
  Truck as TruckIcon,
  Lock,
  Unlock,
  Bell,
  Moon,
  Globe,
  Smartphone,
  Star,
  MessageSquare,
  BookOpen,
  // Added missing icon imports
  Users,
  LogOut
} from 'lucide-react';
import { MOCK_TRIPS, MOCK_TRUCKS } from '../constants';
import { LoadingVerification } from '../types';

// Moved Droplets definition here to avoid "used before declaration" error
const Droplets = ({size}: {size: number}) => <div style={{width: size, height: size}}><Database size={size}/></div>;

const DriverPanel: React.FC = () => {
  const [activeTrip, setActiveTrip] = useState(MOCK_TRIPS[0]);
  const [status, setStatus] = useState(activeTrip.status);
  const [showLoadForm, setShowLoadForm] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  
  // Security/Approval State
  const [verificationStatus, setVerificationStatus] = useState<'None' | 'Pending' | 'Approved' | 'Rejected'>('None');
  const [rejectionReason, setRejectionReason] = useState<string>('');

  const myTruck = MOCK_TRUCKS[0]; // Assuming NY-4492 is my truck
  const driverName = "John Driver";
  const driverId = "D-4022";

  // Simulate Approval for Demo
  useEffect(() => {
    if (verificationStatus === 'Pending') {
      const timer = setTimeout(() => {
        // Randomly simulate approval or rejection for the demo flow
        const roll = Math.random();
        if (roll > 0.1) {
          setVerificationStatus('Approved');
          setStatus('In Progress');
        } else {
          setVerificationStatus('Rejected');
          setRejectionReason('Meter photo is blurry. Please re-take and submit.');
        }
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [verificationStatus]);

  const handlePrimaryAction = () => {
    if (status === 'Pending' || status === 'Started') {
      setShowLoadForm(true);
    } else if (status === 'In Progress') {
      setShowOTP(true);
    } else if (status === 'Delivered') {
      alert('Heading back to base!');
    }
  };

  const getStatusLabel = () => {
    if (verificationStatus === 'Pending') return 'Awaiting Exit Approval';
    if (verificationStatus === 'Rejected') return 'Approval Rejected';
    if (verificationStatus === 'Approved') return 'Exit Allowed';
    
    if (status === 'Pending' || status === 'Started') return 'Initialize Loading';
    if (status === 'In Progress') return 'Arrived at Destination';
    if (status === 'Delivered') return 'Return to Base';
    return 'Start Trip';
  };

  if (showOTP) {
    return (
      <div className="fixed inset-0 bg-white z-[100] p-6 flex flex-col justify-center items-center text-center animate-in fade-in duration-300 overflow-y-auto">
        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-600 mb-6 border-4 border-indigo-100">
          <ShieldCheck size={40} />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">Security Check</h2>
        <p className="text-slate-500 mb-8 max-w-xs text-sm sm:text-base">Ask the warehouse manager to enter the 4-digit drop-off code.</p>
        <div className="flex gap-2 sm:gap-4 mb-10 sm:mb-12">
          {[1,2,3,4].map(i => (
            <input key={i} type="number" className="w-12 h-16 sm:w-16 sm:h-20 bg-slate-50 border-2 border-slate-200 rounded-2xl text-center text-2xl sm:text-3xl font-black text-indigo-600 outline-none focus:border-indigo-500 focus:bg-white transition-all shadow-sm" />
          ))}
        </div>
        <div className="w-full max-w-sm space-y-4">
          <button 
            onClick={() => { setStatus('Delivered'); setShowOTP(false); }}
            className="w-full bg-indigo-600 text-white py-4 sm:py-5 rounded-3xl font-black text-lg sm:text-xl shadow-2xl shadow-indigo-600/30 active:scale-95 transition-all"
          >
            Confirm & Complete
          </button>
          <button onClick={() => setShowOTP(false)} className="w-full py-2 text-slate-400 font-bold uppercase tracking-widest text-[10px] sm:text-xs">Cancel Verification</button>
        </div>
      </div>
    );
  }

  // Mandatory Load Verification Form
  if (showLoadForm) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 p-4 sm:p-6 flex flex-col animate-in slide-in-from-bottom duration-500 max-w-2xl mx-auto w-full">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => setShowLoadForm(false)} className="p-2 bg-white rounded-2xl shadow-sm border border-slate-200 text-slate-600">
             <ChevronRight className="rotate-180" size={24} />
          </button>
          <h2 className="text-lg sm:text-xl font-black tracking-tight">Load Verification & Exit Form</h2>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto pb-4 custom-scrollbar">
          {/* Section 1: Auto-filled Info */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
             <h3 className="text-[10px] font-black text-indigo-500 uppercase tracking-widest flex items-center gap-2">
                <User size={14} /> Personnel & Vehicle Info
             </h3>
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                   <p className="text-[10px] text-slate-400 font-bold uppercase">Driver Name</p>
                   <p className="text-sm font-black text-slate-800">{driverName}</p>
                </div>
                <div className="space-y-1">
                   <p className="text-[10px] text-slate-400 font-bold uppercase">Driver ID</p>
                   <p className="text-sm font-black text-slate-800">{driverId}</p>
                </div>
                <div className="space-y-1">
                   <p className="text-[10px] text-slate-400 font-bold uppercase">Truck Plate</p>
                   <p className="text-sm font-black text-slate-800">{myTruck.plate}</p>
                </div>
                <div className="space-y-1">
                   <p className="text-[10px] text-slate-400 font-bold uppercase">Capacity</p>
                   <p className="text-sm font-black text-slate-800">45,000 Liters</p>
                </div>
             </div>
          </div>

          {/* Section 2: Load Details */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
             <h3 className="text-[10px] font-black text-indigo-500 uppercase tracking-widest flex items-center gap-2">
                <Droplets size={14} /> Load Information
             </h3>
             
             <div className="space-y-4">
                <div>
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Material Type</label>
                   <select className="w-full bg-slate-50 border-2 border-slate-100 p-3 rounded-2xl font-bold text-slate-800 focus:border-indigo-500 outline-none">
                      <option>{activeTrip.material}</option>
                      <option>Chemical Solvent X</option>
                      <option>Crude Oil</option>
                      <option>Jet Fuel A1</option>
                   </select>
                </div>
                <div>
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Loaded Quantity (Liters)</label>
                   <input type="number" placeholder="00,000" className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl font-black text-2xl text-slate-900 focus:border-indigo-500 outline-none" />
                </div>
                <div>
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Loading Location</label>
                   <div className="p-3 bg-slate-50 rounded-2xl border-2 border-slate-100 flex items-center gap-2">
                      <MapPin size={16} className="text-slate-400" />
                      <span className="text-sm font-bold text-slate-600">{activeTrip.origin}</span>
                   </div>
                </div>
             </div>
          </div>

          {/* Section 3: Proof Upload */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
             <h3 className="text-[10px] font-black text-indigo-500 uppercase tracking-widest flex items-center gap-2">
                <Camera size={14} /> Meter Proof (Required)
             </h3>
             <button className="w-full aspect-video border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center gap-3 hover:bg-slate-50 transition-all text-slate-400 group">
                <div className="p-4 bg-slate-100 rounded-full group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-all">
                   <Camera size={32} />
                </div>
                <p className="text-xs font-black uppercase">Take Photo of Storage Meter</p>
             </button>
          </div>

          {/* Section 4: Loader Verification */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
             <h3 className="text-[10px] font-black text-indigo-500 uppercase tracking-widest flex items-center gap-2">
                <Users size={14} /> Loading Personnel Verification
             </h3>
             <div className="space-y-4">
                <input type="text" placeholder="Loader Name" className="w-full bg-slate-50 border-2 border-slate-100 p-3 rounded-2xl font-bold text-sm outline-none" />
                <input type="text" placeholder="Employee ID" className="w-full bg-slate-50 border-2 border-slate-100 p-3 rounded-2xl font-bold text-sm outline-none" />
                <label className="flex items-start gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100 cursor-pointer">
                   <input type="checkbox" className="mt-1 w-5 h-5 rounded border-amber-300 text-amber-600 focus:ring-amber-500" />
                   <span className="text-xs font-bold text-amber-800 leading-tight">
                      I confirm that the quantity mentioned above has been safely loaded and verified by the storage operator.
                   </span>
                </label>
             </div>
          </div>
        </div>

        <div className="pt-4 space-y-3">
          <button 
            onClick={() => {
              setVerificationStatus('Pending');
              setShowLoadForm(false);
            }}
            className="w-full bg-indigo-600 text-white p-5 rounded-3xl font-black text-lg shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3"
          >
            <ShieldCheck size={24} />
            Submit for Approval
          </button>
          <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest">
            Truck exit is electronically locked until approved
          </p>
        </div>
      </div>
    );
  }

  const renderHome = () => (
    <>
      {/* Security Status Banner */}
      {verificationStatus !== 'None' && (
        <div className={`p-4 rounded-3xl mb-6 border flex items-center justify-between shadow-sm animate-in slide-in-from-top duration-500 ${
          verificationStatus === 'Pending' ? 'bg-amber-50 border-amber-100 text-amber-700' :
          verificationStatus === 'Approved' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' :
          'bg-red-50 border-red-100 text-red-700'
        }`}>
          <div className="flex items-center gap-3">
             <div className={`p-2 rounded-xl ${
               verificationStatus === 'Pending' ? 'bg-amber-100 animate-pulse' :
               verificationStatus === 'Approved' ? 'bg-emerald-100' : 'bg-red-100'
             }`}>
                {verificationStatus === 'Pending' ? <Lock size={20} /> : 
                 verificationStatus === 'Approved' ? <Unlock size={20} /> : <XCircle size={20} />}
             </div>
             <div>
                <h4 className="font-black text-sm uppercase tracking-tight">
                  {verificationStatus === 'Pending' ? 'Exit Blocked: Pending Approval' :
                   verificationStatus === 'Approved' ? 'Exit Allowed: Authorized' : 'Exit Blocked: Rejected'}
                </h4>
                <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest">
                  {verificationStatus === 'Pending' ? 'Manager is reviewing your load meter' :
                   verificationStatus === 'Approved' ? 'Load verified. You may proceed to exit' : rejectionReason}
                </p>
             </div>
          </div>
          {verificationStatus === 'Rejected' && (
            <button onClick={() => setShowLoadForm(true)} className="px-4 py-2 bg-red-600 text-white rounded-xl text-[10px] font-black uppercase">
              Re-submit
            </button>
          )}
        </div>
      )}

      <div className="bg-white rounded-[2rem] sm:rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden border-b-8 border-b-slate-100">
        <div className="p-5 sm:p-6 bg-slate-900 text-white">
          <div className="flex justify-between items-center mb-5 sm:mb-6">
            <div>
              <p className="text-[9px] sm:text-[10px] text-indigo-400 font-black uppercase tracking-widest">Active Task</p>
              <h2 className="text-3xl sm:text-4xl font-black mt-1">#400</h2>
            </div>
            <span className={`px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-widest ${
              status === 'In Progress' ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400'
            }`}>
              {status}
            </span>
          </div>
          
          <div className="space-y-5 sm:space-y-6 relative">
            <div className="absolute left-3 top-3 bottom-3 w-0.5 bg-slate-800"></div>
            
            <div className="flex gap-4 sm:gap-5 relative">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center z-10 border-4 border-slate-900 shrink-0 ${status !== 'Pending' ? 'bg-indigo-500' : 'bg-slate-700'}`}>
                {status !== 'Pending' && status !== 'Started' ? <CheckCircle2 size={12} /> : <div className="w-1.5 h-1.5 rounded-full bg-white/20" />}
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Origin</p>
                <h4 className="font-black text-base sm:text-lg">{activeTrip.origin}</h4>
              </div>
            </div>

            <div className="flex gap-4 sm:gap-5 relative">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center z-10 border-4 border-slate-900 shrink-0 ${status === 'Delivered' ? 'bg-indigo-500' : status === 'In Progress' ? 'bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]' : 'bg-slate-700'}`}>
                {status === 'Delivered' ? <CheckCircle2 size={12} /> : <div className="w-1.5 h-1.5 rounded-full bg-white/20" />}
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Destination</p>
                <h4 className="font-black text-base sm:text-lg">{activeTrip.destination}</h4>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-5 sm:p-6 space-y-3 sm:space-y-4">
           <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="text-slate-400 font-bold">CARGO:</span>
              <span className="font-black text-slate-800 uppercase text-right ml-2 truncate">{activeTrip.material}</span>
           </div>
           <div className="h-px bg-slate-100 w-full"></div>
           <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="text-slate-400 font-bold">ETA:</span>
              <span className="font-black text-indigo-600">{activeTrip.eta}</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <button 
          onClick={() => setShowLoadForm(true)}
          className="bg-white p-4 sm:p-6 rounded-[1.8rem] sm:rounded-[2rem] border border-slate-200 shadow-sm flex flex-col items-center gap-2 sm:gap-3 active:scale-95 transition-all text-slate-600 font-black uppercase text-[9px] sm:text-[10px] tracking-widest"
        >
          <div className="p-3 sm:p-4 bg-indigo-50 text-indigo-600 rounded-2xl">
            <Database size={28} />
          </div>
          Loading Report
        </button>
        <button 
          className="bg-white p-4 sm:p-6 rounded-[1.8rem] sm:rounded-[2rem] border border-slate-200 shadow-sm flex flex-col items-center gap-2 sm:gap-3 active:scale-95 transition-all text-slate-600 font-black uppercase text-[9px] sm:text-[10px] tracking-widest"
        >
          <div className="p-3 sm:p-4 bg-emerald-50 text-emerald-600 rounded-2xl">
            <FileText size={28} />
          </div>
          Documents
        </button>
      </div>
    </>
  );

  const renderTrips = () => (
    <div className="space-y-4 animate-in fade-in duration-500 pb-20">
      <h3 className="text-xl font-black text-slate-900 px-2">Trip History</h3>
      {MOCK_TRIPS.map(trip => (
        <div key={trip.id} className="bg-white p-5 rounded-[1.8rem] border border-slate-200 shadow-sm flex flex-col gap-3">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Trip ID</p>
              <h4 className="font-bold text-slate-900">#{trip.id.split('-')[1]}</h4>
            </div>
            <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
              trip.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-50 text-indigo-600'
            }`}>
              {trip.status}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
            <MapPin size={14} className="text-slate-400 shrink-0" />
            <span className="truncate">{trip.origin} → {trip.destination}</span>
          </div>
          <div className="flex justify-between items-center pt-3 border-t border-slate-50">
             <span className="text-[10px] font-black text-slate-400 uppercase">{trip.material}</span>
             <span className="text-[10px] font-bold text-slate-500">{trip.status === 'Delivered' ? 'Delivered 12 Oct' : `ETA ${trip.eta}`}</span>
          </div>
        </div>
      ))}
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm text-center">
         <div className="w-24 h-24 bg-indigo-600 rounded-[2rem] flex items-center justify-center font-black text-3xl text-white mx-auto mb-4 shadow-xl shadow-indigo-200">JD</div>
         <h3 className="text-2xl font-black text-slate-900">John Driver</h3>
         <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Senior Logistics Pilot</p>
         
         <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
               <p className="text-2xl font-black text-indigo-600">142</p>
               <p className="text-[10px] font-black text-slate-400 uppercase">Trips Done</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
               <div className="flex items-center justify-center gap-1 text-2xl font-black text-amber-500">
                 <Star size={20} fill="currentColor" />
                 <span>4.9</span>
               </div>
               <p className="text-[10px] font-black text-slate-400 uppercase">Safety Rank</p>
            </div>
         </div>
      </div>

      <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
         <h4 className="font-black text-slate-900 text-sm uppercase tracking-widest px-2">Compliance</h4>
         <div className="space-y-3">
            <ProfileInfoRow icon={ShieldCheck} label="CDL License" value="Active (Exp 2026)" color="emerald" />
            <ProfileInfoRow icon={History} label="Medical Cert" value="Valid (180 days)" color="indigo" />
            <ProfileInfoRow icon={ShieldAlert} label="HAZMAT Clearance" value="Certified" color="amber" />
         </div>
      </div>

      <button className="w-full p-5 bg-red-50 text-red-600 rounded-2xl font-black flex items-center justify-center gap-3 border border-red-100 active:scale-95 transition-all">
         <LogOut size={20} />
         Sign Out
      </button>
    </div>
  );

  const renderHelp = () => (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <div className="px-2">
         <h3 className="text-2xl font-black text-slate-900">Need Assistance?</h3>
         <p className="text-sm text-slate-500 font-medium">Support is available 24/7 for our drivers.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
         <button className="p-6 bg-red-600 text-white rounded-[2rem] shadow-xl shadow-red-200 flex items-center justify-between group active:scale-95 transition-all">
            <div className="text-left">
               <h4 className="text-xl font-black">Emergency Line</h4>
               <p className="text-sm opacity-80 font-bold">Priority assistance & safety</p>
            </div>
            <div className="p-4 bg-white/20 rounded-2xl">
               <Phone size={28} fill="white" />
            </div>
         </button>

         <div className="grid grid-cols-2 gap-4">
            <HelpButton icon={MessageSquare} label="Live Chat" color="indigo" />
            <HelpButton icon={BookOpen} label="SOP Guide" color="emerald" />
         </div>
      </div>

      <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
         <h4 className="font-black text-slate-900 text-sm uppercase tracking-widest">Common Topics</h4>
         <div className="space-y-2">
            <FaqItem question="Forgot Loading OTP?" />
            <FaqItem question="Fuel Sensor Error?" />
            <FaqItem question="Submit Toll Expenses?" />
         </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <div className="px-2">
         <h3 className="text-2xl font-black text-slate-900">App Settings</h3>
         <p className="text-sm text-slate-500 font-medium">Personalize your driving experience.</p>
      </div>

      <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-2">
        <h4 className="font-black text-slate-900 text-[10px] uppercase tracking-widest px-4 py-2">System Controls</h4>
        <SettingsToggle icon={Bell} label="Push Notifications" description="New trip & safety alerts" active />
        <SettingsToggle icon={Navigation} label="High Accuracy GPS" description="Enhanced route tracking" active />
        <SettingsToggle icon={Moon} label="Night Mode" description="Reduced eye strain at night" />
      </div>

      <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-2">
        <h4 className="font-black text-slate-900 text-[10px] uppercase tracking-widest px-4 py-2">Account & Data</h4>
        <SettingsLink icon={Globe} label="Language" value="English (US)" />
        <SettingsLink icon={Smartphone} label="Connected Devices" value="1 Device" />
        <SettingsLink icon={Lock} label="Change PIN Code" />
      </div>

      <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100 text-center">
        <p className="text-[10px] font-black text-indigo-400 uppercase">App Version</p>
        <p className="text-xs font-bold text-indigo-600">v4.8.2-stable (Houston)</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col pb-32 max-w-2xl mx-auto w-full border-x border-slate-100 shadow-xl overflow-hidden">
      {/* Top Bar: Glanceable Truck Health */}
      <div className="bg-white px-4 sm:px-6 pt-3 pb-3 border-b border-slate-200 sticky top-0 z-40">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-600 rounded-2xl flex items-center justify-center font-black text-base sm:text-lg text-white shadow-lg shadow-indigo-200 shrink-0">JD</div>
            <div>
              <h4 className="font-black text-slate-900 leading-tight text-sm sm:text-base">John Driver</h4>
              <p className="text-[9px] sm:text-[10px] text-slate-400 font-black uppercase tracking-widest">TRUCK: {myTruck.plate}</p>
            </div>
          </div>
          <button className="p-2 sm:p-3 bg-red-50 text-red-600 rounded-2xl border border-red-100 animate-pulse">
            <Phone size={20} fill="currentColor" />
          </button>
        </div>
        
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
           <div className="bg-slate-50 p-2 sm:p-3 rounded-2xl border border-slate-100 flex items-center gap-2 sm:gap-3">
              <Zap size={16} className="text-amber-500 shrink-0" />
              <div>
                <p className="text-[8px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-tighter sm:tracking-normal">FUEL</p>
                <p className="text-xs sm:text-sm font-black leading-none">{myTruck.fuelLevel}%</p>
              </div>
           </div>
           <div className="bg-slate-50 p-2 sm:p-3 rounded-2xl border border-slate-100 flex items-center gap-2 sm:gap-3">
              <History size={16} className="text-indigo-500 shrink-0" />
              <div>
                <p className="text-[8px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-tighter sm:tracking-normal">DRIVE TIME</p>
                <p className="text-xs sm:text-sm font-black leading-none">4h 22m</p>
              </div>
           </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-4 sm:p-6 space-y-6 flex-1 overflow-y-auto custom-scrollbar">
        {activeTab === 'home' && renderHome()}
        {activeTab === 'trips' && renderTrips()}
        {activeTab === 'profile' && renderProfile()}
        {activeTab === 'help' && renderHelp()}
        {activeTab === 'settings' && renderSettings()}
      </div>

      {/* Dynamic Action Button Fixed at Bottom (above nav) - Only on home */}
      {activeTab === 'home' && (
        <div className="fixed bottom-20 left-0 right-0 z-40 max-w-2xl mx-auto px-4 sm:px-6 pointer-events-none">
          <button 
            onClick={handlePrimaryAction}
            disabled={verificationStatus === 'Pending'}
            className={`pointer-events-auto w-full py-5 sm:py-6 rounded-3xl font-black text-lg sm:text-xl shadow-2xl flex items-center justify-center gap-2 sm:gap-3 active:scale-95 transition-all ${
              status === 'Delivered' || verificationStatus === 'Pending'
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' 
              : verificationStatus === 'Rejected'
              ? 'bg-red-600 text-white shadow-red-200'
              : 'bg-indigo-600 text-white shadow-indigo-200'
            }`}
          >
            {verificationStatus === 'Pending' ? <Lock size={24} /> : 
             status === 'In Progress' ? <Navigation size={24} fill="currentColor" /> : 
             <Play size={24} fill="currentColor" />}
            {getStatusLabel().toUpperCase()}
          </button>
        </div>
      )}

      {/* Modern Bottom Navigation - Five Item Layout */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 h-16 sm:h-20 px-2 sm:px-4 flex items-center justify-around z-50 max-w-2xl mx-auto">
        <NavButton icon={Home} label="Home" active={activeTab === 'home'} onClick={() => setActiveTab('home')} />
        <NavButton icon={MapPin} label="Trips" active={activeTab === 'trips'} onClick={() => setActiveTab('trips')} />
        <NavButton icon={User} label="Profile" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
        <NavButton icon={HelpCircle} label="Help" active={activeTab === 'help'} onClick={() => setActiveTab('help')} />
        <NavButton icon={SettingsIcon} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
      </nav>
    </div>
  );
};

const NavButton = ({ icon: Icon, label, active, onClick }: any) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-0.5 sm:gap-1 transition-all flex-1 ${active ? 'text-indigo-600' : 'text-slate-400'}`}>
    <div className={`p-1.5 sm:p-2 rounded-xl transition-colors ${active ? 'bg-indigo-50' : ''}`}>
      <Icon size={20} />
    </div>
    <span className="text-[7px] sm:text-[9px] font-black uppercase tracking-tighter sm:tracking-tight">{label}</span>
  </button>
);

const SettingsToggle = ({ icon: Icon, label, description, active = false }: any) => (
  <div className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors">
    <div className="flex items-center gap-4">
      <div className={`p-2.5 rounded-xl ${active ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'}`}>
        <Icon size={18} />
      </div>
      <div>
        <p className="text-sm font-bold text-slate-900 leading-none">{label}</p>
        <p className="text-[10px] font-medium text-slate-400 mt-1">{description}</p>
      </div>
    </div>
    <div className={`w-10 h-6 rounded-full relative transition-all ${active ? 'bg-indigo-600' : 'bg-slate-200'}`}>
      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${active ? 'right-1' : 'left-1'}`} />
    </div>
  </div>
);

const SettingsLink = ({ icon: Icon, label, value }: any) => (
  <button className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors">
    <div className="flex items-center gap-4">
      <div className="p-2.5 bg-slate-50 text-slate-500 rounded-xl">
        <Icon size={18} />
      </div>
      <p className="text-sm font-bold text-slate-900">{label}</p>
    </div>
    <div className="flex items-center gap-2">
      {value && <span className="text-[10px] font-black text-indigo-400 uppercase">{value}</span>}
      <ChevronRight size={16} className="text-slate-300" />
    </div>
  </button>
);

const ProfileInfoRow = ({ icon: Icon, label, value, color }: any) => (
  <div className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors">
     <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg bg-${color}-50 text-${color}-600`}>
           <Icon size={16} />
        </div>
        <span className="text-xs font-bold text-slate-500">{label}</span>
     </div>
     <span className={`text-xs font-black text-${color}-600`}>{value}</span>
  </div>
);

const HelpButton = ({ icon: Icon, label, color }: any) => (
  <button className={`p-6 bg-white rounded-[2rem] border border-slate-200 shadow-sm flex flex-col items-center gap-3 active:scale-95 transition-all`}>
     <div className={`p-4 bg-${color}-50 text-${color}-600 rounded-2xl`}>
        <Icon size={24} />
     </div>
     <span className="text-xs font-black text-slate-900 uppercase tracking-widest">{label}</span>
  </button>
);

const FaqItem = ({ question }: any) => (
  <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-200 transition-all text-left">
     <span className="text-sm font-bold text-slate-700">{question}</span>
     <ChevronRight size={16} className="text-slate-400" />
  </button>
);

export default DriverPanel;
