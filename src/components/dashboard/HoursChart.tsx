'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis } from 'recharts';
import type { Timeframe } from '@/data/time-data';
import { timeData } from '@/data/time-data';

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
    { name: 'Sun', hours: 30}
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
    <div className="space-y-4 p-4 rounded-lg bg-card">
        <div>
            <p className="text-muted-foreground">Daily Hours</p>
            <p className="text-4xl font-bold">{totalHours}h</p>
            <p className="text-sm text-muted-foreground">Today</p>
        </div>
      <div className="h-32">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
            <Bar dataKey="hours" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
