import { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { MorningBlock } from './pages/MorningBlock';
import { AfternoonBlock } from './pages/AfternoonBlock';
import { CrmArea } from './pages/CrmArea';
import { HistoryContacts } from './pages/HistoryContacts';

function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard': return <Dashboard />;
      case 'morning': return <MorningBlock />;
      case 'afternoon': return <AfternoonBlock />;
      case 'crm': return <CrmArea />;
      case 'history': return <HistoryContacts />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-brand-light font-sans overflow-hidden">
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />
      <main className="flex-1 h-full overflow-y-auto relative">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
