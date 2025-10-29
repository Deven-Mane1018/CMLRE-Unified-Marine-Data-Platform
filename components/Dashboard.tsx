import React, { useState } from 'react';
import Card from './Card';
import InteractiveMap from './InteractiveMap';
import ForecastChart from './charts/ForecastChart';
import IngestChart from './charts/IngestChart';
import CatchChart from './charts/CatchChart';
import SubmissionsChart from './charts/SubmissionsChart';
import ActiveDatasetsModal from './modals/ActiveDatasetsModal';
import RunningModelsModal from './modals/RunningModelsModal';
import GeneratedReportsModal from './modals/GeneratedReportsModal';
import SystemStatusModal from './modals/SystemStatusModal';

const Dashboard: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'datasets' | 'models' | 'reports' | 'status' | null>(null);

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gold-400">Platform Dashboard</h2>
        <p className="text-slate-400 mt-1">Overview of marine research activities and data streams.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Active Datasets" onClick={() => setActiveModal('datasets')}>
          <div className="flex items-center">
            <p className="text-4xl font-bold text-gold-300">1,284</p>
            <p className="ml-3 text-sm text-green-400">+12 this week</p>
          </div>
        </Card>
        <Card title="Models Running" onClick={() => setActiveModal('models')}>
          <div className="flex items-center">
            <p className="text-4xl font-bold text-gold-300">76</p>
             <p className="ml-3 text-sm text-slate-400">Stable</p>
          </div>
        </Card>
        <Card title="Reports Generated" onClick={() => setActiveModal('reports')}>
           <div className="flex items-center">
            <p className="text-4xl font-bold text-gold-300">431</p>
             <p className="ml-3 text-sm text-green-400">+5 today</p>
          </div>
        </Card>
        <Card title="System Status" onClick={() => setActiveModal('status')}>
            <div className="flex items-center">
                <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse mr-2"></div>
                <p className="text-lg font-semibold text-green-400">All Systems Normal</p>
            </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <Card title="Live Expedition Tracker">
                <div className="h-96 rounded-lg overflow-hidden">
                    <InteractiveMap />
                </div>
            </Card>
        </div>
        <div>
            <Card title="Chlorophyll-a Forecast">
                <div className="h-96">
                  <ForecastChart />
                </div>
            </Card>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <Card title="Oceanography Data Ingest">
            <div className="h-48">
                <IngestChart />
            </div>
         </Card>
         <Card title="Fisheries Catch Analysis">
            <div className="h-48">
                <CatchChart />
            </div>
         </Card>
         <Card title="Molecular Sequence Submissions">
            <div className="h-48">
                <SubmissionsChart />
            </div>
         </Card>
      </div>

      <ActiveDatasetsModal isOpen={activeModal === 'datasets'} onClose={() => setActiveModal(null)} />
      <RunningModelsModal isOpen={activeModal === 'models'} onClose={() => setActiveModal(null)} />
      <GeneratedReportsModal isOpen={activeModal === 'reports'} onClose={() => setActiveModal(null)} />
      <SystemStatusModal isOpen={activeModal === 'status'} onClose={() => setActiveModal(null)} />
    </div>
  );
};

export default Dashboard;
