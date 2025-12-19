import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { ChartDataPoint } from '../types';

interface BarChartProps {
  data: ChartDataPoint[];
  dataKey?: string;
  name?: string;
  color?: string;
  height?: number;
  emptyMessage?: string;
}

export function StarsByLanguageChart({ 
  data, 
  dataKey = 'value',
  name = 'Value',
  color = '#8884d8',
  height = 300,
  emptyMessage = 'No data available'
}: BarChartProps) {
  if (data.length === 0) {
    return <div className="empty-chart">{emptyMessage}</div>;
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="name" 
          angle={-45} 
          textAnchor="end" 
          height={80}
          interval={0}
        />
        <YAxis />
        <Tooltip 
          formatter={(value: number | undefined) => value?.toLocaleString() ?? '0'}
          labelStyle={{ color: '#333' }}
        />
        <Legend />
        <Bar dataKey={dataKey} fill={color} name={name} />
      </BarChart>
    </ResponsiveContainer>
  );
}

