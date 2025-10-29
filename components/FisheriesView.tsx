import React from 'react';
import Card from './Card';
import { Fish, Ship, Anchor, ChevronsRight } from 'lucide-react';
import FleetDistributionMap from './FleetDistributionMap';

const FisheriesView: React.FC = () => {
  const speciesData = [
    { name: 'Tuna (Yellowfin)', trend: '+5%', color: 'text-green-400' },
    { name: 'Sardine', trend: '-2%', color: 'text-red-400' },
    { name: 'Mackerel', trend: '+1.5%', color: 'text-green-400' },
    { name: 'Shrimp', trend: '+8%', color: 'text-green-400' },
  ];
  
  const otolithQueue = [
      { id: 'OT-831', vessel: 'RV Sagar Sampada', status: 'Awaiting Prep' },
      { id: 'OT-832', vessel: 'FV Amrita', status: 'Imaging' },
      { id: 'OT-833', vessel: 'RV Sagar Kanya', status: 'Queued' },
      { id: 'OT-834', vessel: 'FV Varsha', status: 'Awaiting Prep' },
  ];

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gold-400">Fisheries Management</h2>
        <p className="text-slate-400 mt-1">Monitoring and analysis of fish stocks and fleet activity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total Catch (Last 24h)">
          <div className="flex items-baseline">
            <p className="text-4xl font-bold text-gold-300">1,204</p>
            <p className="ml-2 text-sm text-slate-400">Metric Tons</p>
            <Fish className="ml-auto h-8 w-8 text-blue-400/50"/>
          </div>
        </Card>
        <Card title="Active Vessels">
           <div className="flex items-baseline">
            <p className="text-4xl font-bold text-gold-300">89</p>
            <p className="ml-2 text-sm text-slate-400">In Monitored Zone</p>
            <Ship className="ml-auto h-8 w-8 text-slate-400/50"/>
          </div>
        </Card>
        <Card title="Stock Health">
           <div className="flex items-baseline">
            <p className="text-4xl font-bold text-green-400">Stable</p>
            <p className="ml-2 text-sm text-slate-400">92% Healthy</p>
            <Anchor className="ml-auto h-8 w-8 text-green-400/50"/>
          </div>
        </Card>
        <Card title="AI Catch Prediction">
           <div className="flex items-baseline">
            <p className="text-4xl font-bold text-gold-300">High</p>
            <p className="ml-2 text-sm text-slate-400">Next 48h</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Catch by Species (Weekly Trend)">
          <div className="space-y-4">
            {speciesData.map(s => (
              <div key={s.name} className="flex justify-between items-center">
                <span className="font-semibold">{s.name}</span>
                <span className={`text-sm font-bold ${s.color}`}>{s.trend}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="AI-Generated Insight">
            <h4 className="text-md font-semibold text-gold-300 mb-2">Potential Overfishing Alert</h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              Vessel tracking data indicates a high concentration of fishing activity in grid square G-14, which correlates with declining Sardine catch reports. Recommend issuing a temporary advisory to redirect fleet efforts and allow for stock recovery. Increased Yellowfin Tuna activity is noted further offshore, likely following warmer water currents.
            </p>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Fleet Distribution">
            <div className="h-64 rounded-lg overflow-hidden">
                <FleetDistributionMap />
            </div>
        </Card>
        <Card title="Otolith Analysis Queue">
            <div className="space-y-3">
                {otolithQueue.map(item => (
                    <div key={item.id} className="flex items-center justify-between text-sm p-2 rounded-md bg-cod-gray-950/40">
                        <div>
                            <span className="font-mono text-gold-400/80 mr-4">{item.id}</span>
                            <span className="font-semibold text-slate-300">{item.vessel}</span>
                        </div>
                        <div className="flex items-center">
                           <span className={`font-semibold mr-2 ${item.status === 'Imaging' ? 'text-yellow-400' : 'text-slate-400'}`}>{item.status}</span>
                           <ChevronsRight className="w-4 h-4 text-gold-600"/>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
      </div>
    </div>
  );
};

export default FisheriesView;