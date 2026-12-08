import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Programs from './pages/Programs';
import Tutor from './pages/Tutor';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<string>('home');

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home onNavigate={setCurrentView} />;
      case 'programs':
        return <Programs onNavigate={setCurrentView} />;
      case 'tutor':
        return <Tutor />;
      default:
        return <Home onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="animate-in fade-in duration-500">
        {renderView()}
      </main>
      
      <footer className="bg-white border-t border-slate-200 mt-20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500">
          <p className="mb-2">&copy; {new Date().getFullYear()} Symbiosis MBA Nexus. Not affiliated officially with SIU.</p>
          <p className="text-sm">Built to help students aspire and achieve.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
