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
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4 lg:p-8">
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-4 lg:grid-rows-2 gap-6">
        <div className="lg:row-span-2">
          <ProfileCard
            selectedTimeframe={timeframe}
            setTimeframe={setTimeframe}
          />
        </div>

        {timeData.map((item, index) => (
          <div key={item.title} className="lg:col-span-1">
            <TimeCard
              title={item.title}
              icon={item.icon}
              bgColor={item.color}
              timeframeData={item.timeframes[timeframe]}
              timeframe={timeframe}
            />
          </div>
        ))}

        <div className="lg:col-span-2 lg:row-span-2 lg:col-start-2 lg:row-start-2">
            <PomodoroTimer />
        </div>

      </main>
    </div>
  );
}
