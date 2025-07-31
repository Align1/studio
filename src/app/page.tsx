'use client';

import { useState } from 'react';
import type { Timeframe } from '@/data/time-data';
import { timeData } from '@/data/time-data';
import { ProfileCard } from '@/components/dashboard/ProfileCard';
import { TimeCard } from '@/components/dashboard/TimeCard';
import { PomodoroTimer } from '@/components/dashboard/PomodoroTimer';

export default function Home() {
  const [timeframe, setTimeframe] = useState<Timeframe>('weekly');

  return (
    <main className="min-h-screen w-full bg-background text-foreground flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-auto md:auto-rows-fr gap-6">
          <div className="lg:row-span-2">
            <ProfileCard selectedTimeframe={timeframe} setTimeframe={setTimeframe} />
          </div>
          <div className="md:col-span-1 lg:col-span-3 lg:row-span-1">
            <PomodoroTimer />
          </div>

          {timeData.map((item) => (
            <TimeCard
              key={item.title}
              title={item.title}
              icon={item.icon}
              bgColor={item.color}
              timeframeData={item.timeframes[timeframe]}
              timeframe={timeframe}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
