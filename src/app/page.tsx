
'use client';

import { useState } from 'react';
import type { Timeframe, TimeTrackingItem } from '@/data/time-data';
import { timeData as initialTimeData } from '@/data/time-data';
import { ProfileCard } from '@/components/dashboard/ProfileCard';
import { TimeCard } from '@/components/dashboard/TimeCard';
import { Header } from '@/components/dashboard/Header';
import { Plus } from 'lucide-react';
import { AddTaskForm } from '@/components/dashboard/AddTaskForm';
import { time } from 'console';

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

  const handleAddTask = (newTask: Omit<TimeTrackingItem, 'icon' | 'color' | 'timeframes'>) => {
    const newTimeTrackingItem: TimeTrackingItem = {
      ...newTask,
      icon: Plus,
      color: '#4f4f4f',
      timeframes: {
        daily: { current: 0, previous: 0 },
        weekly: { current: 0, previous: 0 },
        monthly: { current: 0, previous: 0 },
      },
    };

    const projectExists = timeData.some(item => item.title === newTask.project);

    if (projectExists) {
        setTimeData(
            timeData.map(item => 
                item.title === newTask.project 
                    ? { ...item, description: `${item.description}, ${newTask.title}` } 
                    : item
            )
        );
    } else {
        const newProject: TimeTrackingItem = {
            title: newTask.project,
            description: newTask.title,
            icon: Plus,
            color: '#4f4f4f',
            timeframes: {
              daily: { current: 0, previous: 0 },
              weekly: { current: 0, previous: 0 },
              monthly: { current: 0, previous: 0 },
            },
        };
        setTimeData(prev => [...prev, newProject]);
    }
  };


  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4 lg:p-8">
      <div className="w-full max-w-6xl space-y-8">
        <Header>
            <AddTaskForm 
              onAddTask={handleAddTask} 
              projects={timeData.map(t => t.title)}
            />
        </Header>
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
