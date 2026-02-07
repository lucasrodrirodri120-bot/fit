
import React, { useState, useEffect } from 'react';
import { Page, Athlete, AIPlanResponse } from './types';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './views/Dashboard';
import Training from './views/Training';
import Analytics from './views/Analytics';
import Library from './views/Library';
import Profile from './views/Profile';
import AICoach from './views/AICoach';
import Onboarding from './views/Onboarding';
import WelcomeVideo from './views/WelcomeVideo';
import TestSession from './views/TestSession';

const DEFAULT_ATHLETE: Athlete = {
  name: "Alex Rivera",
  age: 26,
  weight: 82,
  height: 184,
  sport: "Running",
  level: "Élite",
  goals: ["Aumentar VO2 Max", "Optimización de Resistencia"],
  metrics: {
    vo2max: 58.5,
    fatigue: 42,
    recovery: 78,
    trainingLoad: 1250,
  }
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('onboarding');
  const [athlete, setAthlete] = useState<Athlete>(DEFAULT_ATHLETE);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [plansHistory, setPlansHistory] = useState<AIPlanResponse[]>([]);

  useEffect(() => {
    if (isOnboarded) {
      setShowWelcome(true);
    }
  }, [isOnboarded]);

  const handleOnboardingComplete = (data: any) => {
    setAthlete({ ...DEFAULT_ATHLETE, ...data });
    setIsOnboarded(true);
  };

  const handleWelcomeFinished = () => {
    setShowWelcome(false);
    setCurrentPage('dashboard');
  };

  const handlePlanGenerated = (newPlan: AIPlanResponse) => {
    const planWithMeta = {
      ...newPlan,
      id: `plan-${Date.now()}`,
      date: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })
    };
    setPlansHistory(prev => [planWithMeta, ...prev]);
  };

  const renderPage = () => {
    if (!isOnboarded && currentPage === 'onboarding') {
      return <Onboarding onComplete={handleOnboardingComplete} />;
    }

    switch (currentPage) {
      case 'dashboard': return <Dashboard athlete={athlete} onNavigate={setCurrentPage} />;
      case 'training': return <Training athlete={athlete} onPlanGenerated={handlePlanGenerated} />;
      case 'analytics': return <Analytics athlete={athlete} />;
      case 'library': return <Library athlete={athlete} plansHistory={plansHistory} />;
      case 'profile': return <Profile athlete={athlete} />;
      case 'ai-coach': return <AICoach athlete={athlete} />;
      case 'test-session': return <TestSession onComplete={() => setCurrentPage('dashboard')} />;
      default: return <Dashboard athlete={athlete} onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex h-screen bg-black text-slate-100 overflow-hidden">
      {showWelcome && (
        <WelcomeVideo 
          userName={athlete.name} 
          onFinished={handleWelcomeFinished} 
        />
      )}

      {isOnboarded && !showWelcome && (
        <Sidebar 
          currentPage={currentPage} 
          onNavigate={setCurrentPage} 
        />
      )}
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {isOnboarded && !showWelcome && <TopBar athlete={athlete} onNavigate={setCurrentPage} />}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
};

export default App;
