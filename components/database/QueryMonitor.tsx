import React, { useState, useEffect } from 'react';
import { Code } from 'lucide-react';

interface Query {
  id: number;
  sql: string;
  user: string;
  time: number;
}

const mockUsers = ['Data Scientist', 'AI Model', 'Analyst', 'API'];
const mockTables = ['sst_measurements', 'catch_records', 'edna_sequences', 'vessel_tracking'];

const generateMockQuery = (id: number): Query => {
  const table = mockTables[Math.floor(Math.random() * mockTables.length)];
  return {
    id,
    sql: `SELECT * FROM ${table} WHERE timestamp > NOW() - INTERVAL '1 hour' LIMIT 100;`,
    user: mockUsers[Math.floor(Math.random() * mockUsers.length)],
    time: Math.floor(Math.random() * 200) + 20,
  };
};

const QueryMonitor: React.FC = () => {
  const [queries, setQueries] = useState<Query[]>(() => [
    generateMockQuery(1),
    generateMockQuery(2),
    generateMockQuery(3),
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setQueries(prevQueries => {
        const nextId = (prevQueries[0]?.id || 0) + 1;
        const newQueries = [generateMockQuery(nextId), ...prevQueries];
        if (newQueries.length > 20) {
          newQueries.pop();
        }
        return newQueries;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full overflow-y-auto font-mono text-xs pr-2 space-y-2">
      {queries.map(query => (
        <div key={query.id} className="p-2 bg-cod-gray-950/50 rounded-md animate-fade-in-fast">
          <div className="flex justify-between items-center text-slate-500 mb-1">
            <span>User: <span className="text-gold-400/80">{query.user}</span></span>
            <span>Time: <span className="text-green-400">{query.time}ms</span></span>
          </div>
          <div className="flex items-start">
            <Code className="h-3 w-3 text-slate-600 mt-0.5 mr-2 flex-shrink-0" />
            <p className="text-slate-300 break-all">{query.sql}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QueryMonitor;
