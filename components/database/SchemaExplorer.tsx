import React, { useState } from 'react';
import { ChevronRight, Folder, Table } from 'lucide-react';

const schemaData = {
  oceanography: ['sst_measurements', 'salinity_profiles', 'chlorophyll_data', 'wave_buoy_readings'],
  fisheries: ['catch_records', 'vessel_tracking', 'otolith_images', 'stock_assessments'],
  molecular_biology: ['edna_sequences', 'genome_assemblies', 'sample_metadata', 'taxonomic_ids'],
};

type SchemaName = keyof typeof schemaData;

const SchemaItem: React.FC<{ schemaName: string, tables: string[] }> = ({ schemaName, tables }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <div 
        className="flex items-center p-2 rounded-md cursor-pointer hover:bg-cod-gray-950/50"
        onClick={() => setIsOpen(!isOpen)}
      >
        <ChevronRight className={`h-4 w-4 mr-2 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
        <Folder className="h-5 w-5 mr-2 text-gold-500" />
        <span className="font-semibold text-slate-300">{schemaName}</span>
      </div>
      {isOpen && (
        <div className="pl-8 mt-1 space-y-1">
          {tables.map(table => (
            <div key={table} className="flex items-center p-1.5 rounded-md">
              <Table className="h-4 w-4 mr-2 text-slate-500" />
              <span className="text-sm text-slate-400 font-mono">{table}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const SchemaExplorer: React.FC = () => {
  return (
    <div className="space-y-2">
      {Object.keys(schemaData).map(key => (
        <SchemaItem 
          key={key} 
          schemaName={key}
          tables={schemaData[key as SchemaName]} 
        />
      ))}
    </div>
  );
};

export default SchemaExplorer;
