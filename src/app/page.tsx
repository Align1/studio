

'use client';

import { useState, useEffect } from 'react';
import type { Timeframe } from '@/data/time-data';
import { ProfileCard } from '@/components/dashboard/ProfileCard';
import { Plus, Settings } from 'lucide-react';
import { AddTaskForm } from '@/components/dashboard/AddTaskForm';
import { Sidebar, SidebarContent, SidebarHeader, SidebarTrigger, SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { TimeframeSwitcher } from '@/components/dashboard/TimeframeSwitcher';
import dynamic from 'next/dynamic';
import { TaskList, Project } from '@/components/dashboard/TaskList';
import Link from 'next/link';
import { projectData as initialProjectData } from '@/data/projects';

const HoursChart = dynamic(() => import('@/components/dashboard/HoursChart').then(m => m.HoursChart), {
  ssr: false,
  loading: () => null,
});


export default function Home() {
  const [timeframe, setTimeframe] = useState<Timeframe>('daily');
  const [tasks, setTasks] = useState<Project[]>(initialProjectData.daily);
  const [activeTaskId, setActiveTaskId] = useState<number | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (activeTaskId !== null) {
      interval = setInterval(() => {
        setTasks(prevTasks =>
          prevTasks.map(task => {
            if (task.id === activeTaskId) {
              const [hours = 0, minutes = 0, seconds = 0] = task.time.split(/h|m|s/).map(s => parseInt(s.trim(), 10) || 0);
              let totalSeconds = hours * 3600 + minutes * 60 + seconds;
              totalSeconds++;
              const newHours = Math.floor(totalSeconds / 3600);
              const newMinutes = Math.floor((totalSeconds % 3600) / 60);
              const newSeconds = totalSeconds % 60;

              return {
                ...task,
                time: `${newHours}h ${newMinutes}m ${newSeconds}s`,
              };
            }
            return task;
          })
        );
      }, 1000);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [activeTaskId]);

  useEffect(() => {
    setTasks((initialProjectData as any)[timeframe] || initialProjectData.daily);
    setActiveTaskId(null);
  }, [timeframe]);

  const handleTogglePlay = (taskId: number) => {
    if (activeTaskId === taskId) {
      setActiveTaskId(null);
    } else {
      setActiveTaskId(taskId);
    }
  };


  const handleAddTask = () => {
    // ...
  };

  const handleUpdateTask = (taskId: number, newTitle: string, newDescription: string, newTime: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, title: newTitle, description: newDescription, time: newTime } : task
      )
    );
  };

  const handleDeleteTask = (taskId: number) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  };


  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="flex items-center justify-between">
          <h1 className="text-xl font-bold">Time Tracker</h1>
          <div className="flex items-center">
            <AddTaskForm onAddTask={handleAddTask} projects={[]}>
              <Button variant="ghost" size="icon">
                <Plus />
              </Button>
            </AddTaskForm>
            <Link href="/settings">
              <Button variant="ghost" size="icon">
                <Settings />
              </Button>
            </Link>
          </div>
        </SidebarHeader>
        <SidebarContent className="p-4 space-y-6">
          <ProfileCard />
          <TimeframeSwitcher selected={timeframe} onSelect={setTimeframe} />
          <HoursChart timeframe={timeframe} />
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="flex flex-col p-4">
          <header className="flex w-full items-center justify-start p-2 md:hidden">
             <SidebarTrigger />
          </header>
          <div className="flex-grow w-full max-w-4xl mx-auto py-8">
            <TaskList
              timeframe={timeframe}
              tasks={tasks}
              activeTaskId={activeTaskId}
              onTogglePlay={handleTogglePlay}
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
            />
          </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
