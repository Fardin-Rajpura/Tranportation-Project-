
import React from 'react';
import { 
  LayoutDashboard, 
  Truck as TruckIcon, 
  Users, 
  MapPin, 
  Database, 
  TrendingUp, 
  Settings, 
  LogOut, 
  Bell, 
  Menu,
  ShieldAlert,
  Search,
  ChevronRight,
  X,
  User as UserIcon,
  CheckCircle2,
  AlertTriangle,
  Info,
  Clock
} from 'lucide-react';
import { UserRole, User, Notification } from '../types';
import { LOGO, MOCK_NOTIFICATIONS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
  activeView: string;
  setActiveView: (view: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, activeView, setActiveView }) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(window.innerWidth > 1024);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [showNotifications, setShowNotifications] = React.useState(false);
  const [showProfile, setShowProfile] = React.useState(false);
  const [notifications, setNotifications] = React.useState<Notification[]>(MOCK_NOTIFICATIONS);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['OWNER', 'MANAGER'] },
    { id: 'trucks', label: 'Trucks Management', icon: TruckIcon, roles: ['OWNER', 'MANAGER'] },
    { id: 'drivers', label: 'Drivers', icon: Users, roles: ['OWNER', 'MANAGER'] },
    { id: 'trips', label: 'Trips & Logistics', icon: MapPin, roles: ['OWNER', 'MANAGER', 'DRIVER'] },
    { id: 'storage', label: 'Storage Vault', icon: Database, roles: ['OWNER', 'MANAGER'] },
    { id: 'financials', label: 'Pricing & Profit', icon: TrendingUp, roles: ['OWNER'] },
    { id: 'settings', label: 'Settings', icon: Settings, roles: ['OWNER', 'MANAGER', 'DRIVER'] },
  ];

  const filteredNav = navItems.filter(item => item.roles.includes(user.role));

  const NavContent = () => (
    <>
      <div className="p-4 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3">
          {LOGO}
          {(sidebarOpen || isMobileMenuOpen) && <span className="text-white font-bold text-lg tracking-tight">NEXUS<span className="text-indigo-400">VAULT</span></span>}
        </div>
        {isMobileMenuOpen && (
          <button onClick={() => setIsMobileMenuOpen(false)} className="lg:hidden text-slate-400">
            <X size={24} />
          </button>
        )}
      </div>
      
      <nav className="flex-1 mt-6 px-3 space-y-2 overflow-y-auto custom-scrollbar">
        {filteredNav.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setActiveView(item.id);
              if (window.innerWidth < 1024) setIsMobileMenuOpen(false);
            }}
            className={`w-full flex items-center p-3 rounded-xl transition-all ${
              activeView === item.id 
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' 
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} className={(sidebarOpen || isMobileMenuOpen) ? 'mr-3' : 'mx-auto'} />
            {(sidebarOpen || isMobileMenuOpen) && <span className="font-medium whitespace-nowrap">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={onLogout}
          className="w-full flex items-center p-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-500 transition-all"
        >
          <LogOut size={20} className={(sidebarOpen || isMobileMenuOpen) ? 'mr-3' : 'mx-auto'} />
          {(sidebarOpen || isMobileMenuOpen) && <span className="font-medium">Sign Out</span>}
        </button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden relative">
      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-slate-900 z-[70] transform transition-transform duration-300 lg:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col`}>
        <NavContent />
      </aside>

      {/* Desktop Sidebar */}
      <aside className={`hidden lg:flex ${sidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 transition-all duration-300 flex-col z-50`}>
        <NavContent />
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-40">
          <div className="flex items-center gap-3 sm:gap-4">
            <button 
              onClick={() => {
                if (window.innerWidth < 1024) setIsMobileMenuOpen(true);
                else setSidebarOpen(!sidebarOpen);
              }} 
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            >
              <Menu size={20} />
            </button>
            <div className="hidden sm:flex items-center bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
              <Search size={16} className="text-slate-400 mr-2" />
              <input 
                type="text" 
                placeholder="Search Nexus Vault..." 
                className="bg-transparent text-sm focus:outline-none w-32 lg:w-64"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="flex gap-1 sm:gap-2 mr-1 sm:mr-2 relative">
              <button className="p-2 text-slate-400 hover:text-amber-500 relative">
                <ShieldAlert size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full border-2 border-white"></span>
              </button>
              
              {/* Notifications */}
              <div className="relative">
                <button 
                  onClick={() => {
                    setShowNotifications(!showNotifications);
                    setShowProfile(false);
                  }}
                  className={`p-2 transition-colors relative ${showNotifications ? 'text-indigo-600 bg-indigo-50 rounded-lg' : 'text-slate-400 hover:text-indigo-600'}`}
                >
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white font-bold">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 z-[100] overflow-hidden animate-in fade-in zoom-in duration-200">
                    <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                      <h3 className="font-bold text-slate-900">Notifications</h3>
                      <button 
                        onClick={markAllAsRead}
                        className="text-xs text-indigo-600 font-semibold hover:underline"
                      >
                        Mark all read
                      </button>
                    </div>
                    <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                      {notifications.length > 0 ? (
                        notifications.map((n) => (
                          <div 
                            key={n.id} 
                            className={`p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer relative ${!n.read ? 'bg-indigo-50/30' : ''}`}
                          >
                            {!n.read && <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500" />}
                            <div className="flex gap-3">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                                n.type === 'warning' ? 'bg-amber-100 text-amber-600' :
                                n.type === 'error' ? 'bg-red-100 text-red-600' :
                                n.type === 'success' ? 'bg-emerald-100 text-emerald-600' :
                                'bg-blue-100 text-blue-600'
                              }`}>
                                {n.type === 'warning' && <AlertTriangle size={18} />}
                                {n.type === 'error' && <ShieldAlert size={18} />}
                                {n.type === 'success' && <CheckCircle2 size={18} />}
                                {n.type === 'info' && <Info size={18} />}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className={`text-sm ${!n.read ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>{n.title}</p>
                                <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{n.message}</p>
                                <div className="flex items-center gap-1 mt-2 text-[10px] text-slate-400 font-medium">
                                  <Clock size={10} />
                                  {n.timestamp}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-8 text-center">
                          <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400">
                            <Bell size={24} />
                          </div>
                          <p className="text-sm text-slate-500 font-medium">No new notifications</p>
                        </div>
                      )}
                    </div>
                    <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
                      <button className="text-xs text-slate-500 font-bold hover:text-indigo-600 transition-colors">
                        View All Activity
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowProfile(!showProfile);
                  setShowNotifications(false);
                }}
                className={`flex items-center gap-2 sm:gap-3 border-l border-slate-200 pl-2 sm:pl-4 transition-all ${showProfile ? 'opacity-80' : ''}`}
              >
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold text-slate-900 leading-none">{user.name}</p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">{user.role}</p>
                </div>
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold border-2 border-white shadow-sm shrink-0">
                  {user.name.charAt(0)}
                </div>
              </button>

              {showProfile && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-200 z-[100] overflow-hidden animate-in fade-in zoom-in duration-200">
                  <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                    <p className="text-sm font-bold text-slate-900">{user.name}</p>
                    <p className="text-xs text-slate-500 font-medium truncate">{user.email}</p>
                  </div>
                  <div className="p-2">
                    <button 
                      onClick={() => {
                        setActiveView('settings');
                        setShowProfile(false);
                      }}
                      className="w-full flex items-center gap-3 p-2.5 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-all text-sm font-medium"
                    >
                      <UserIcon size={18} />
                      My Profile
                    </button>
                    <button 
                      onClick={() => {
                        setActiveView('settings');
                        setShowProfile(false);
                      }}
                      className="w-full flex items-center gap-3 p-2.5 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-all text-sm font-medium"
                    >
                      <Settings size={18} />
                      Account Settings
                    </button>
                  </div>
                  <div className="p-2 border-t border-slate-100">
                    <button 
                      onClick={onLogout}
                      className="w-full flex items-center gap-3 p-2.5 rounded-xl text-red-600 hover:bg-red-50 transition-all text-sm font-bold"
                    >
                      <LogOut size={18} />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-slate-50 p-4 sm:p-6 custom-scrollbar">
          <div className="max-w-7xl mx-auto space-y-6">
            <nav className="flex mb-2 sm:mb-4 text-[10px] sm:text-xs font-medium text-slate-400 items-center gap-2">
              <span className="hidden sm:inline">Nexus Vault</span>
              <span className="sm:hidden">NV</span>
              <ChevronRight size={12} />
              <span className="text-indigo-600 capitalize font-bold">{activeView.replace('-', ' ')}</span>
            </nav>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
