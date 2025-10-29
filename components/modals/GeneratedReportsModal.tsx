import React from 'react';
import Modal from '../Modal';
import { Eye, Download } from 'lucide-react';

interface GeneratedReportsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const mockReports = [
  { title: 'Q3 Fisheries Abundance Analysis', date: '2024-07-28' },
  { title: 'Tuna Migration Patterns in the Indian Ocean', date: '2024-07-25' },
  { title: 'eDNA Biodiversity Hotspot Mapping', date: '2024-07-22' },
  { title: 'Impact of SST on Plankton Blooms', date: '2024-07-20' },
  { title: 'Annual Fleet Activity Summary - 2023', date: '2024-07-15' },
];

const GeneratedReportsModal: React.FC<GeneratedReportsModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Generated Reports">
      <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
        {mockReports.map((report, index) => (
          <div key={index} className="flex justify-between items-center p-3 bg-cod-gray-950/50 rounded-lg border border-transparent hover:border-gold-600/20 transition-colors">
            <div>
              <p className="font-semibold text-slate-200">{report.title}</p>
              <p className="text-xs text-slate-500">Generated on: {report.date}</p>
            </div>
            <div className="flex space-x-2">
              <button className="p-2 text-slate-400 hover:text-gold-400 transition-colors" aria-label="View report">
                <Eye className="h-5 w-5" />
              </button>
              <button className="p-2 text-slate-400 hover:text-gold-400 transition-colors" aria-label="Download report">
                <Download className="h-5 w-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
};

export default GeneratedReportsModal;
