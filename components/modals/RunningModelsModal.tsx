import React from 'react';
import Modal from '../Modal';
import { Cpu, BrainCircuit } from 'lucide-react';

interface RunningModelsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const mockModels = [
  { name: 'SST_Forecast_LSTM', task: '7-Day Temperature Forecast', status: 'Stable', usage: 75 },
  { name: 'Species_ID_CNN', task: 'Otolith Image Classification', status: 'Processing', usage: 92 },
  { name: 'eDNA_Cluster_BERT', task: 'Sequence Anomaly Detection', status: 'Stable', usage: 60 },
  { name: 'Catch_Prediction_XGB', task: 'Fisheries Yield Forecast', status: 'Training', usage: 88 },
  { name: 'Plankton_Bloom_GAN', task: 'Image Synthesis', status: 'Idle', usage: 15 },
];

const statusColors: { [key: string]: string } = {
  Stable: 'bg-green-500',
  Processing: 'bg-yellow-500 animate-pulse',
  Training: 'bg-blue-500 animate-pulse',
  Idle: 'bg-slate-500',
};

const RunningModelsModal: React.FC<RunningModelsModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Running AI Models">
      <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
        {mockModels.map((model, index) => (
          <div key={index} className="p-4 bg-cod-gray-950/50 rounded-lg border border-gold-600/10">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-bold text-gold-400 flex items-center"><BrainCircuit className="h-5 w-5 mr-2" />{model.name}</p>
                <p className="text-sm text-slate-400 mt-1">{model.task}</p>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <div className={`w-3 h-3 rounded-full ${statusColors[model.status]}`}></div>
                <span className="font-semibold">{model.status}</span>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between items-center text-xs text-slate-400 mb-1">
                <span className="flex items-center"><Cpu className="h-3 w-3 mr-1" /> Resource Usage</span>
                <span>{model.usage}%</span>
              </div>
              <div className="w-full bg-cod-gray-950/80 rounded-full h-2">
                <div className="bg-gradient-to-r from-gold-600 to-gold-400 h-2 rounded-full" style={{ width: `${model.usage}%` }}></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
};

export default RunningModelsModal;
