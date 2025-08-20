
'use client';

import { useState } from 'react';
import type { Timeframe } from '@/data/time-data';
import { timeData as initialTimeData } from '@/data/time-data';
import { ProfileCard } from '@/components/dashboard/ProfileCard';
import { TimeCard } from '@/components/dashboard/TimeCard';
import { PomodoroTimer } from '@/components/dashboard/PomodoroTimer';
import { Header } from '@/components/dashboard/Header';
import { TaskList } from '@/components/dashboard/TaskList';
import { HoursChart } from '@/components/dashboard/HoursChart';

export default function Home() {
  const [timeframe, setTimeframe] = useState<Timeframe>('weekly');
  const [timeData, setTimeData] = useState(initialTimeData);

  const handleUpdateTask = (taskId: string, newDescription: string) => {
    setTimeData(
      timeData.map((task) =>
        task.title === taskId ? { ...task, description: newDescription } : task
      )
    );
  };

  const handleDeleteTask = (taskId: string) => {
    setTimeData(timeData.filter((task) => task.title !== taskId));
  };


  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4 lg:p-8">
      <div className="w-full max-w-6xl space-y-8">
        <Header />
        <main className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <ProfileCard
              selectedTimeframe={timeframe}
              setTimeframe={setTimeframe}
            />
          </div>
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {timeData.map((item) => (
              <TimeCard
                key={item.title}
                title={item.title}
                description={item.description}
                icon={item.icon}
                bgColor={item.color}
                timeframeData={item.timeframes[timeframe]}
                timeframe={timeframe}
                onUpdate={handleUpdateTask}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
