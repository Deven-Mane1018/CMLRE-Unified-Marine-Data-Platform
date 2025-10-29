import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import OceanographyView from './components/OceanographyView';
import FisheriesView from './components/FisheriesView';
import MolecularView from './components/MolecularView';
import DatabaseView from './components/DatabaseView'; // Import the new view
import SettingsModal from './components/modals/SettingsModal';
import UploadDataModal from './components/modals/UploadDataModal';
import NewReportModal from './components/modals/NewReportModal';
import Chatbot from './components/Chatbot';
import type { ViewType } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [isSettingsModalOpen, setSettingsModalOpen] = useState(false);
  const [isUploadModalOpen, setUploadModalOpen] = useState(false);
  const [isNewReportModalOpen, setNewReportModalOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case 'oceanography':
        return <OceanographyView />;
      case 'fisheries':
        return <FisheriesView />;
      case 'molecular':
        return <MolecularView />;
      case 'database': // Add the new case
        return <DatabaseView />;
      case 'dashboard':
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-cod-gray-950 text-slate-300 font-sans">
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        onUploadClick={() => setUploadModalOpen(true)}
        onNewReportClick={() => setNewReportModalOpen(true)}
        onSettingsClick={() => setSettingsModalOpen(true)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onSettingsClick={() => setSettingsModalOpen(true)} />
        <main className="flex-1 overflow-y-auto p-8 bg-cod-gray-950/80">
          {renderView()}
        </main>
      </div>
      <Chatbot />

      <SettingsModal isOpen={isSettingsModalOpen} onClose={() => setSettingsModalOpen(false)} />
      <UploadDataModal isOpen={isUploadModalOpen} onClose={() => setUploadModalOpen(false)} />
      <NewReportModal isOpen={isNewReportModalOpen} onClose={() => setNewReportModalOpen(false)} />
    </div>
  );
}

export default App;