
'use client';

import { useState, useEffect } from 'react';
import type { Timeframe } from '@/data/time-data';
import { ProfileCard } from '@/components/dashboard/ProfileCard';
import { Plus, Settings } from 'lucide-react';
import { AddTaskForm } from '@/components/dashboard/AddTaskForm';
import { Sidebar, SidebarContent, SidebarHeader, SidebarTrigger, SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { TimeframeSwitcher } from '@/components/dashboard/TimeframeSwitcher';
import { HoursChart } from '@/components/dashboard/HoursChart';
import { TaskList, Project } from '@/components/dashboard/TaskList';
import { PomodoroTimer } from '@/components/dashboard/PomodoroTimer';
import Link from 'next/link';
import { projectData as initialProjectData } from '@/data/projects';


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
              const [hours, minutes, seconds] = task.time.split(/[\s'"]+/).map(Number);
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
    setTasks(initialProjectData[timeframe] || initialProjectData.daily);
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
          <TaskList
            timeframe={timeframe}
            tasks={tasks}
            activeTaskId={activeTaskId}
            onTogglePlay={handleTogglePlay}
           />
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="flex flex-col items-center justify-center p-4">
          <header className="flex w-full items-center justify-start p-2 md:hidden">
             <SidebarTrigger />
          </header>
          <div className="flex-grow w-full max-w-md flex items-center justify-center">
            <PomodoroTimer />
          </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
