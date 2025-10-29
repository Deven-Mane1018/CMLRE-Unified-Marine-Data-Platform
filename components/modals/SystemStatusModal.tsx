import React from 'react';
import Modal from '../Modal';

interface SystemStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const mockStatus = [
  { service: 'API Endpoint', status: 'Operational', lastCheck: 'Just now' },
  { service: 'Database Connection', status: 'Operational', lastCheck: 'Just now' },
  { service: 'Data Ingestion Pipeline', status: 'Operational', lastCheck: '1 minute ago' },
  { service: 'AI Model Server', status: 'Operational', lastCheck: 'Just now' },
  { service: 'Geospatial Service', status: 'Degraded', lastCheck: '5 minutes ago' },
  { service: 'Authentication Service', status: 'Operational', lastCheck: 'Just now' },
];

const statusInfo: { [key: string]: { color: string; text: string } } = {
  Operational: { color: 'bg-green-500', text: 'text-green-400' },
  Degraded: { color: 'bg-yellow-500', text: 'text-yellow-400' },
  Offline: { color: 'bg-red-500', text: 'text-red-400' },
};

const SystemStatusModal: React.FC<SystemStatusModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="System Health Status">
        <div className="space-y-3">
            <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-center">
                <p className="font-bold text-green-300">All primary systems operational.</p>
            </div>
             {mockStatus.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-cod-gray-950/50 rounded-lg">
                    <p className="font-semibold text-slate-200">{item.service}</p>
                    <div className="flex items-center space-x-2">
                         <p className={`text-sm font-bold ${statusInfo[item.status].text}`}>{item.status}</p>
                         <div className={`w-3 h-3 rounded-full ${statusInfo[item.status].color}`}></div>
                    </div>
                </div>
             ))}
             <p className="text-xs text-slate-500 text-center pt-2">Status checked automatically every 5 minutes.</p>
        </div>
    </Modal>
  );
};

export default SystemStatusModal;
