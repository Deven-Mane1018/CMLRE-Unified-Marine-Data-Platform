import React from 'react';
import Card from './Card';
import { Dna, TestTube, Microscope, FileJson } from 'lucide-react';
import SequencerChart from './charts/SequencerChart';

const MolecularView: React.FC = () => {
  const recentSamples = [
    { id: '#AR734', status: 'Complete', species: 'Thunnus albacares', color: 'text-green-400' },
    { id: '#AR735', status: 'Processing', species: 'Pending...', color: 'text-yellow-400' },
    { id: '#AR736', status: 'Queued', species: 'N/A', color: 'text-slate-500' },
    { id: '#AR737', status: 'Complete', species: 'Sardinella longiceps', color: 'text-green-400' },
  ];

  const topGenera = [
    { name: 'Thunnus', percentage: 28 },
    { name: 'Sardinella', percentage: 19 },
    { name: 'Ostreopsis', percentage: 12 },
    { name: 'Stolephorus', percentage: 9 },
  ];

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gold-400">Molecular Data Analysis</h2>
        <p className="text-slate-400 mt-1">eDNA sequencing, genomics, and species identification.</p>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Samples Processed (Today)">
          <div className="flex items-baseline">
            <p className="text-4xl font-bold text-gold-300">216</p>
            <TestTube className="ml-auto h-8 w-8 text-blue-400/50"/>
          </div>
        </Card>
        <Card title="Unique Species Identified">
           <div className="flex items-baseline">
            <p className="text-4xl font-bold text-gold-300">48</p>
            <p className="ml-2 text-sm text-slate-400">This week</p>
            <Dna className="ml-auto h-8 w-8 text-green-400/50"/>
          </div>
        </Card>
        <Card title="Sequencer Status">
           <div className="flex items-baseline">
            <p className="text-4xl font-bold text-green-400">Online</p>
            <p className="ml-2 text-sm text-slate-400">2/2 Active</p>
            <Microscope className="ml-auto h-8 w-8 text-slate-400/50"/>
          </div>
        </Card>
        <Card title="Data Export Queue">
           <div className="flex items-baseline">
            <p className="text-4xl font-bold text-gold-300">4</p>
            <p className="ml-2 text-sm text-slate-400">GenBank format</p>
            <FileJson className="ml-auto h-8 w-8 text-gold-400/50"/>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Recent eDNA Sample Status">
            <div className="space-y-3">
              {recentSamples.map(sample => (
                <div key={sample.id} className="grid grid-cols-3 items-center text-sm">
                  <span className="font-mono text-slate-400">{sample.id}</span>
                  <span className={`font-semibold ${sample.color}`}>{sample.status}</span>
                  <span className="italic text-slate-300 truncate">{sample.species}</span>
                </div>
              ))}
            </div>
        </Card>
        <Card title="AI-Assisted Anomaly Detection">
             <h4 className="text-md font-semibold text-gold-300 mb-2">Unidentified Sequence Cluster</h4>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              A novel genetic sequence cluster (ID: <span className="font-mono">CL-04B</span>) has been detected across multiple samples from the Andaman Sea. It shows a 78% match with the <span className="italic">Ostreopsis</span> genus (a type of dinoflagellate) but with significant variations. This could indicate a new species or a known species expanding its range. Further phylogenetic analysis is recommended.
            </p>
            <div className="flex justify-end">
              <button className="flex items-center bg-gold-600/50 hover:bg-gold-600 text-gold-100 font-bold py-2 px-4 rounded-lg transition-colors text-sm">
                <Dna className="h-4 w-4 mr-2" />
                Initiate Analysis
              </button>
            </div>
        </Card>
      </div>
      
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <Card title="Sequencer Throughput (Last 24h)">
            <div className="h-64">
                <SequencerChart />
            </div>
         </Card>
         <Card title="Top Identified Genera">
            <div className="space-y-4">
                {topGenera.map(genus => (
                    <div key={genus.name}>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="font-semibold italic text-slate-300">{genus.name}</span>
                            <span className="font-bold text-gold-400">{genus.percentage}%</span>
                        </div>
                        <div className="w-full bg-cod-gray-950/50 rounded-full h-2.5">
                            <div className="bg-gradient-to-r from-gold-600 to-gold-400 h-2.5 rounded-full" style={{ width: `${genus.percentage}%` }}></div>
                        </div>
                    </div>
                ))}
            </div>
         </Card>
      </div>
    </div>
  );
};

export default MolecularView;