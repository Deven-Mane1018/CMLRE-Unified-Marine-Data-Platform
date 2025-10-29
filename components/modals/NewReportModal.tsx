import React from 'react';
import Modal from '../Modal';
import { FileText } from 'lucide-react';

interface NewReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NewReportModal: React.FC<NewReportModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Generate New Report">
      <div className="space-y-4">
        <div>
          <label htmlFor="reportTitle" className="block text-sm font-medium text-gold-400/80 mb-1">Report Title</label>
          <input
            type="text"
            id="reportTitle"
            placeholder="e.g., Q3 Fisheries Abundance Analysis"
            className="w-full bg-cod-gray-950/50 border border-gold-600/20 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all"
          />
        </div>
        <div>
          <label htmlFor="reportDescription" className="block text-sm font-medium text-gold-400/80 mb-1">Data & Parameters</label>
          <textarea
            id="reportDescription"
            rows={4}
            placeholder="Describe the data to include or the questions to answer..."
            className="w-full bg-cod-gray-950/50 border border-gold-600/20 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all"
          />
        </div>
        <div className="flex justify-end">
          <button className="flex items-center bg-gold-500 hover:bg-gold-600 text-cod-gray-950 font-bold py-2 px-4 rounded-lg transition-colors">
            <FileText className="h-5 w-5 mr-2" />
            Generate Report
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default NewReportModal;
