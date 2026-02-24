
import React from 'react';
import { User } from './types';
import Auth from './components/Auth';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import StorageVault from './components/StorageVault';
import DriverPanel from './components/DriverPanel';
import TrucksManagement from './components/TrucksManagement';
import DriversManagement from './components/DriversManagement';
import TripsLogistics from './components/TripsLogistics';
import Financials from './components/Financials';
import Settings from './components/Settings';
import ManagerDashboard from './components/ManagerDashboard';

const App: React.FC = () => {
  const [user, setUser] = React.useState<User | null>(null);
  const [activeView, setActiveView] = React.useState('dashboard');

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

  const renderContent = () => {
    // If it's a driver, default to DriverPanel regardless of other routes (Mobile first design)
    if (user.role === 'DRIVER') {
      return <DriverPanel />;
    }

    switch (activeView) {
      case 'dashboard':
        return user.role === 'OWNER' ? <Dashboard /> : <ManagerDashboard />;
      case 'storage':
        return <StorageVault role={user.role} />;
      case 'trucks':
        return <TrucksManagement role={user.role} />;
      case 'drivers':
        return <DriversManagement role={user.role} />;
      case 'trips':
        return <TripsLogistics role={user.role} />;
      case 'financials':
        return <Financials />;
      case 'settings':
        return <Settings role={user.role} />;
      default:
        return user.role === 'OWNER' ? <Dashboard /> : <ManagerDashboard />;
    }
  };

  return (
    <Layout 
      user={user} 
      onLogout={() => setUser(null)} 
      activeView={activeView} 
      setActiveView={setActiveView}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
