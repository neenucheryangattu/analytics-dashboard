import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { ChartDataPoint } from '../types';

interface LineChartProps {
  data: ChartDataPoint[];
  dataKey?: string;
  name?: string;
  color?: string;
  height?: number;
  emptyMessage?: string;
}

export function ReposByDateChart({ 
  data, 
  dataKey = 'value',
  name = 'Value',
  color = '#82ca9d',
  height = 300,
  emptyMessage = 'No data available'
}: LineChartProps) {
  if (data.length === 0) {
    return <div className="empty-chart">{emptyMessage}</div>;
  }

  // Calculate interval to prevent label overcrowding
  let labelInterval = 0;
  if (data.length > 12) {
    labelInterval = Math.ceil(data.length / 12);
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 100 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="name" 
          angle={-45} 
          textAnchor="end" 
          height={50}
          interval={labelInterval}
          tick={{ fontSize: 11 }}
        />
        <YAxis />
        <Tooltip 
          formatter={(value: number | undefined) => value?.toLocaleString() ?? '0'}
          labelStyle={{ color: '#333' }}
        />
        <Legend />
        <Line 
          type="monotone" 
          dataKey={dataKey} 
          stroke={color} 
          strokeWidth={2}
          name={name}
          dot={{ r: 4 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

