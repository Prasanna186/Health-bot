import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';
import { MOCK_HEALTH_DATA, getTranslations } from '../constants';
import { Language } from '../types';
import { Heart, Activity } from 'lucide-react';

interface DashboardProps {
  language: Language;
}

const Dashboard: React.FC<DashboardProps> = ({ language }) => {
  const t = getTranslations(language).dashboard;

  return (
    <div className="h-full overflow-y-auto p-4 pb-24 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold text-gray-900">{t.title}</h1>
        <span className="text-xs font-medium text-brand-600 bg-brand-50 px-3 py-1 rounded-full">{t.subtitle}</span>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 text-red-500 mb-3">
            <div className="p-2 bg-red-50 rounded-lg">
              <Heart size={20} />
            </div>
            <span className="text-sm font-medium text-gray-500">{t.bp}</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">120<span className="text-lg text-gray-400">/80</span></p>
          <div className="flex items-center gap-1 mt-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <p className="text-xs text-green-600 font-medium">{t.normal}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 text-blue-500 mb-3">
            <div className="p-2 bg-blue-50 rounded-lg">
               <Activity size={20} />
            </div>
            <span className="text-sm font-medium text-gray-500">{t.sugar}</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">96 <span className="text-sm text-gray-400 font-normal">mg/dL</span></p>
          <div className="flex items-center gap-1 mt-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <p className="text-xs text-green-600 font-medium">{t.normal}</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-gray-500">{t.chartBp}</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={MOCK_HEALTH_DATA} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#9ca3af', fontSize: 12}} 
                dy={10}
              />
              <YAxis 
                hide 
                domain={[100, 160]} 
              />
              <Tooltip 
                contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px -2px rgb(0 0 0 / 0.1)'}}
              />
              <ReferenceLine y={140} label="High Risk" stroke="#ef4444" strokeDasharray="3 3" className="text-xs" />
              <Line 
                type="monotone" 
                dataKey="systolic" 
                stroke="#CE1126" 
                strokeWidth={3} 
                dot={{r: 4, fill: '#CE1126', strokeWidth: 2, stroke: '#fff'}}
                activeDot={{r: 6, strokeWidth: 0}}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-gray-500">{t.chartSugar}</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={MOCK_HEALTH_DATA} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#9ca3af', fontSize: 12}} 
                dy={10}
              />
              <YAxis hide />
              <Tooltip 
                contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px -2px rgb(0 0 0 / 0.1)'}}
              />
               <Line 
                type="monotone" 
                dataKey="bloodSugar" 
                stroke="#3A7728" 
                strokeWidth={3} 
                dot={{r: 4, fill: '#3A7728', strokeWidth: 2, stroke: '#fff'}}
                activeDot={{r: 6, strokeWidth: 0}}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;