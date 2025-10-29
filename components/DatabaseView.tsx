import React from 'react';
import Card from './Card';
import { Database, Table, Zap, Clock } from 'lucide-react';
import SchemaExplorer from './database/SchemaExplorer';
import QueryMonitor from './database/QueryMonitor';
import QueryPerformanceChart from './charts/QueryPerformanceChart';

const DatabaseView: React.FC = () => {
  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gold-400">Database Management</h2>
        <p className="text-slate-400 mt-1">Explore schemas, monitor live queries, and view performance metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total Size">
          <div className="flex items-baseline">
            <p className="text-4xl font-bold text-gold-300">47.8</p>
            <p className="ml-2 text-sm text-slate-400">Terabytes</p>
            <Database className="ml-auto h-8 w-8 text-blue-400/50"/>
          </div>
        </Card>
        <Card title="Tables">
           <div className="flex items-baseline">
            <p className="text-4xl font-bold text-gold-300">112</p>
            <p className="ml-2 text-sm text-slate-400">Across 3 schemas</p>
            <Table className="ml-auto h-8 w-8 text-green-400/50"/>
          </div>
        </Card>
        <Card title="Active Connections">
           <div className="flex items-baseline">
            <p className="text-4xl font-bold text-gold-300">37</p>
             <p className="ml-2 text-sm text-slate-400">Live queries</p>
            <Zap className="ml-auto h-8 w-8 text-yellow-400/50"/>
          </div>
        </Card>
        <Card title="Avg. Query Time">
           <div className="flex items-baseline">
            <p className="text-4xl font-bold text-gold-300">128</p>
            <p className="ml-2 text-sm text-slate-400">milliseconds</p>
            <Clock className="ml-auto h-8 w-8 text-slate-400/50"/>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card title="Schema Explorer">
            <div className="h-[450px] overflow-y-auto">
              <SchemaExplorer />
            </div>
          </Card>
        </div>
        <div className="lg:col-span-2">
          <Card title="Live Query Monitor">
            <div className="h-64">
              <QueryMonitor />
            </div>
          </Card>
           <Card title="Query Performance (Last Hour)" className="mt-6">
            <div className="h-48">
              <QueryPerformanceChart />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DatabaseView;
