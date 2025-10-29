import React from 'react';
import Modal from '../Modal';
import { Search, Waves, Fish, Dna } from 'lucide-react';

interface ActiveDatasetsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const mockDatasets = [
  { name: 'Bay of Bengal SST - Q3 2024', type: 'Oceanography', size: '2.1 GB', updated: '2 hours ago' },
  { name: 'Yellowfin Tuna Catch Data - 2023', type: 'Fisheries', size: '450 MB', updated: '1 day ago' },
  { name: 'Andaman Sea eDNA Sequences', type: 'Molecular', size: '12.5 GB', updated: '5 hours ago' },
  { name: 'Arabian Sea Salinity Profile', type: 'Oceanography', size: '800 MB', updated: '3 days ago' },
  { name: 'Indian Mackerel Otolith Images', type: 'Fisheries', size: '3.2 GB', updated: '1 week ago' },
  { name: 'Plankton Bloom Satellite Imagery', type: 'Oceanography', size: '7.8 GB', updated: '15 minutes ago' },
  { name: 'Sardine Genome Assembly v2', type: 'Molecular', size: '22 GB', updated: '2 weeks ago' },
];

const typeIcons = {
  Oceanography: <Waves className="h-5 w-5 text-blue-400" />,
  Fisheries: <Fish className="h-5 w-5 text-green-400" />,
  Molecular: <Dna className="h-5 w-5 text-purple-400" />,
};

const ActiveDatasetsModal: React.FC<ActiveDatasetsModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Active Datasets">
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gold-400/60" />
          <input
            type="text"
            placeholder="Filter datasets..."
            className="w-full bg-cod-gray-950/50 border border-gold-600/20 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all"
          />
        </div>
        <div className="max-h-[60vh] overflow-y-auto pr-2">
          <div className="space-y-2">
            {mockDatasets.map((dataset, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center p-3 bg-cod-gray-950/50 rounded-lg border border-transparent hover:border-gold-600/20 transition-colors">
                <div className="col-span-2 flex items-center">
                  <div className="mr-3 flex-shrink-0">{typeIcons[dataset.type as keyof typeof typeIcons]}</div>
                  <div>
                    <p className="font-semibold text-slate-200">{dataset.name}</p>
                    <p className="text-xs text-slate-400 md:hidden">{dataset.type}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-300">{dataset.size}</p>
                <p className="text-sm text-slate-400">{dataset.updated}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ActiveDatasetsModal;
