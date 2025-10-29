import React from 'react';
import Modal from '../Modal';
import { UploadCloud } from 'lucide-react';

interface UploadDataModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const UploadDataModal: React.FC<UploadDataModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Upload New Dataset">
      <div className="space-y-4">
        <div className="border-2 border-dashed border-gold-600/30 rounded-lg p-8 text-center cursor-pointer hover:bg-gold-500/5 transition-colors">
          <div className="w-16 h-16 bg-cod-gray-950 rounded-full flex items-center justify-center mx-auto mb-4 border border-gold-600/20">
            <UploadCloud className="w-8 h-8 text-gold-400"/>
          </div>
          <p className="text-gold-400/80 mb-2 font-semibold">Drag & drop files here or click to browse</p>
          <p className="text-xs text-slate-500">Supports: CSV, NetCDF, FASTA, GenBank</p>
        </div>

        <div>
          <label htmlFor="datasetName" className="block text-sm font-medium text-gold-400/80 mb-1">Dataset Name</label>
          <input
            type="text"
            id="datasetName"
            placeholder="e.g., Arabian Sea eDNA Samples - Q3 2024"
            className="w-full bg-cod-gray-950/50 border border-gold-600/20 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all"
          />
        </div>
        <div>
          <label htmlFor="datasetType" className="block text-sm font-medium text-gold-400/80 mb-1">Discipline</label>
          <select id="datasetType" className="w-full bg-cod-gray-950/50 border border-gold-600/20 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all appearance-none">
            <option>Oceanography</option>
            <option>Fisheries</option>
            <option>Molecular</option>
          </select>
        </div>

        <div className="flex justify-end">
          <button className="flex items-center bg-gold-500 hover:bg-gold-600 text-cod-gray-950 font-bold py-2 px-4 rounded-lg transition-colors">
            <UploadCloud className="h-5 w-5 mr-2" />
            Upload and Process
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default UploadDataModal;
