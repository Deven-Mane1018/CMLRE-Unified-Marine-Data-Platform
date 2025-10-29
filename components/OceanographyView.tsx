import React from 'react';
import Card from './Card';
import InteractiveMap from './InteractiveMap';
import ForecastChart from './charts/ForecastChart';
import { Thermometer, Wind, Droplets } from 'lucide-react';

const OceanographyView: React.FC = () => {
  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gold-400">Oceanography</h2>
        <p className="text-slate-400 mt-1">Analysis of physical and biological properties of the ocean.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Sea Surface Temperature (SST)">
          <div className="flex items-baseline">
            <p className="text-4xl font-bold text-gold-300">28.4°C</p>
            <p className="ml-2 text-red-400 text-sm font-semibold">↑ 0.2°C</p>
            <Thermometer className="ml-auto h-8 w-8 text-red-400/50"/>
          </div>
        </Card>
        <Card title="Salinity">
          <div className="flex items-baseline">
            <p className="text-4xl font-bold text-gold-300">34.1 PSU</p>
            <p className="ml-2 text-slate-400 text-sm font-semibold">↓ 0.05</p>
            <Droplets className="ml-auto h-8 w-8 text-blue-400/50"/>
          </div>
        </Card>
        <Card title="Current Speed">
          <div className="flex items-baseline">
            <p className="text-4xl font-bold text-gold-300">1.2 knots</p>
            <p className="ml-2 text-slate-400 text-sm font-semibold">Consistent</p>
            <Wind className="ml-auto h-8 w-8 text-slate-400/50"/>
          </div>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
            <Card title="Area of Interest - Bay of Bengal">
                <div className="h-[500px] rounded-lg overflow-hidden">
                    <InteractiveMap />
                </div>
            </Card>
        </div>
        <div className="lg:col-span-2">
            <Card title="7-Day Chlorophyll-a Forecast">
                <div className="h-80">
                  <ForecastChart />
                </div>
            </Card>
            <Card title="AI-Generated Summary" className="mt-6">
              <p className="text-sm text-slate-300 leading-relaxed">
                Based on current satellite imagery and model outputs, an upwelling event is predicted off the coast of Andhra Pradesh within the next 48-72 hours. This is expected to increase chlorophyll-a concentrations, potentially leading to a phytoplankton bloom. Sea surface temperatures remain slightly above average for this time of year.
              </p>
            </Card>
        </div>
      </div>
    </div>
  );
};

export default OceanographyView;
