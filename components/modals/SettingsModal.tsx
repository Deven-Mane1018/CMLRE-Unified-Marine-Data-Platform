import React from 'react';
import Modal from '../Modal';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const Toggle: React.FC<{ label: string; description: string; enabled: boolean }> = ({ label, description, enabled }) => (
  <div className="flex justify-between items-center p-3 bg-cod-gray-950/50 rounded-lg">
    <div>
      <p className="font-semibold text-slate-300">{label}</p>
      <p className="text-xs text-slate-500">{description}</p>
    </div>
    <div className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer ${enabled ? 'bg-gold-500' : 'bg-slate-700'}`}>
      <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${enabled ? 'translate-x-6' : ''}`}></div>
    </div>
  </div>
);

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Application Settings">
      <div className="space-y-4">
        <h3 className="text-md font-semibold text-gold-400/90 border-b border-gold-600/10 pb-2">Notifications</h3>
        <Toggle label="Email Notifications" description="Receive updates via email." enabled={true} />
        <Toggle label="Push Notifications" description="Get real-time alerts in your browser." enabled={false} />
        
        <h3 className="text-md font-semibold text-gold-400/90 border-b border-gold-600/10 pb-2 pt-4">Theme</h3>
        <Toggle label="Dark Mode" description="Currently enabled." enabled={true} />

        <div className="flex justify-end pt-4">
          <button onClick={onClose} className="bg-gold-500 hover:bg-gold-600 text-cod-gray-950 font-bold py-2 px-5 rounded-lg transition-colors">
            Save Changes
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default SettingsModal;
