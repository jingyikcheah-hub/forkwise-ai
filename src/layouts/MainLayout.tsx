import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { BrainCircuit } from 'lucide-react';

const MainLayout: React.FC = () => {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      {/* Navigation */}
      <header className={`px-6 py-4 flex items-center justify-between border-b ${isLanding ? 'border-transparent' : 'border-outline-variant/30'} bg-surface/80 backdrop-blur-md sticky top-0 z-50`}>
        <Link to="/" className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight">
          <BrainCircuit className="w-6 h-6" />
          <span>Forkwise AI</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-on-surface-variant">
          <Link to="/architecture" className="hover:text-primary transition-colors">How it works</Link>
          <Link to="/story" className="hover:text-primary transition-colors">Impact</Link>
          {!isLanding && (
            <Link to="/intake" className="px-4 py-2 bg-primary text-on-primary rounded-full hover:bg-primary/90 transition-colors">
              New Simulation
            </Link>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-on-surface-variant/60 border-t border-outline-variant/20 mt-auto">
        <p>Forkwise AI - Decision Support Simulator (Hackathon MVP)</p>
      </footer>
    </div>
  );
};

export default MainLayout;
