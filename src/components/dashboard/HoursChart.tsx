'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { timeData } from '@/data/time-data';
import type { Timeframe } from '@/data/time-data';

const dailyData = [
  { name: 'Mon', hours: timeData.find(d => d.title === 'Work')?.timeframes.daily.current || 0 },
  { name: 'Tue', hours: timeData.find(d => d.title === 'Play')?.timeframes.daily.current || 0 },
  { name: 'Wed', hours: timeData.find(d => d.title === 'Study')?.timeframes.daily.current || 0 },
  { name: 'Thu', hours: timeData.find(d => d.title === 'Exercise')?.timeframes.daily.current || 0 },
  { name: 'Fri', hours: timeData.find(d => d.title === 'Social')?.timeframes.daily.current || 0 },
  { name: 'Sat', hours: timeData.find(d => d.title === 'Self Care')?.timeframes.daily.current || 0 },
  { name: 'Sun', hours: (timeData.find(d => d.title === 'Work')?.timeframes.daily.current || 0) + 1 },
];

const weeklyData = [
    { name: 'Mon', hours: 25 },
    { name: 'Tue', hours: 15 },
    { name: 'Wed', hours: 10 },
    { name: 'Thu', hours: 18 },
    { name: 'Fri', hours: 5 },
    { name: 'Sat', hours: 35 },
    { name: 'Sun', anme: 'Sun', hours: 30}
]


const monthlyData = [
    { name: 'Week 1', hours: 40 },
    { name: 'Week 2', hours: 35 },
    { name: 'Week 3', hours: 45 },
    { name: 'Week 4', hours: 38 },
]


interface HoursChartProps {
    timeframe: Timeframe;
}

export function HoursChart({timeframe}: HoursChartProps) {
    const dataMap = {
        daily: dailyData,
        weekly: weeklyData,
        monthly: monthlyData,
    }
    const chartData = dataMap[timeframe];
    
    const totalHours = chartData.reduce((sum, item) => sum + item.hours, 0);

  return (
    <div className="space-y-4">
        <div>
            <p className="text-muted-foreground">Hours Tracked</p>
            <p className="text-4xl font-bold">{totalHours}h 0m</p>
            <p className="text-green-500 text-sm">This {timeframe.charAt(0).toUpperCase() + timeframe.slice(1)} +10%</p>
        </div>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 0, right: 0, left: -30, bottom: -10 }}>
            <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
            <YAxis hide={true} />
            <Bar dataKey="hours" fill="hsl(var(--secondary))" radius={[4, 4, 4, 4]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
