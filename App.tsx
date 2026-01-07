
import React, { useState, useEffect } from 'react';
import { AppTab } from './types';
import Dashboard from './components/Dashboard';
import NearbyPlaces from './components/NearbyPlaces';
import ItineraryPlanner from './components/ItineraryPlanner';
import Translator from './components/Translator';
import Emergency from './components/Emergency';
import { 
  MapPin, 
  Calendar, 
  Languages, 
  PhoneCall, 
  LayoutDashboard,
  Compass
} from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    // Geolocation
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => console.error("Error fetching location", error)
      );
    }

    // PWA Install Prompt Listener
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });

    window.addEventListener('appinstalled', () => {
      setDeferredPrompt(null);
      console.log('PWA was installed');
    });
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`User response to the install prompt: ${outcome}`);
    setDeferredPrompt(null);
  };

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.DASHBOARD:
        return <Dashboard onNavigate={setActiveTab} onInstall={handleInstallClick} isInstallable={!!deferredPrompt} />;
      case AppTab.NEARBY:
        return <NearbyPlaces location={userLocation} />;
      case AppTab.ITINERARY:
        return <ItineraryPlanner />;
      case AppTab.TRANSLATE:
        return <Translator location={userLocation} />;
      case AppTab.EMERGENCY:
        return <Emergency />;
      default:
        return <Dashboard onNavigate={setActiveTab} onInstall={handleInstallClick} isInstallable={!!deferredPrompt} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto shadow-2xl overflow-hidden border-x border-slate-200">
      {/* Header */}
      <header className="bg-white px-6 py-4 border-b border-slate-100 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-xl flex items-center justify-center shadow-md shadow-blue-100 group">
            <Compass className="text-white w-5 h-5 animate-logo" />
          </div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">hopNgo</h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-[10px] font-bold px-2 py-1 bg-blue-50 text-blue-600 rounded-full border border-blue-100 uppercase tracking-tighter">
            PRO
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-100 px-6 py-3 flex justify-between items-center z-20 max-w-md mx-auto">
        <NavButton 
          active={activeTab === AppTab.DASHBOARD} 
          onClick={() => setActiveTab(AppTab.DASHBOARD)}
          icon={<LayoutDashboard size={20} />}
          label="Home"
        />
        <NavButton 
          active={activeTab === AppTab.NEARBY} 
          onClick={() => setActiveTab(AppTab.NEARBY)}
          icon={<MapPin size={20} />}
          label="Nearby"
        />
        <NavButton 
          active={activeTab === AppTab.ITINERARY} 
          onClick={() => setActiveTab(AppTab.ITINERARY)}
          icon={<Calendar size={20} />}
          label="Plan"
        />
        <NavButton 
          active={activeTab === AppTab.TRANSLATE} 
          onClick={() => setActiveTab(AppTab.TRANSLATE)}
          icon={<Languages size={20} />}
          label="Talk"
        />
        <NavButton 
          active={activeTab === AppTab.EMERGENCY} 
          onClick={() => setActiveTab(AppTab.EMERGENCY)}
          icon={<PhoneCall size={20} />}
          label="Help"
        />
      </nav>
    </div>
  );
};

const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ 
  active, onClick, icon, label 
}) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-blue-600 scale-110' : 'text-slate-400 hover:text-slate-600'}`}
  >
    {icon}
    <span className="text-[10px] font-semibold uppercase tracking-wider">{label}</span>
  </button>
);

export default App;