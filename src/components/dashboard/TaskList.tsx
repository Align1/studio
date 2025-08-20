

'use client'

import { useState } from 'react';
import Image from 'next/image';
import { MoreHorizontal, Play, Pause, Edit, Trash2 } from 'lucide-react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import type { Timeframe } from '@/data/time-data';
import { projectData } from '@/data/projects';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export interface Project {
  id: number;
  title: string;
  description: string;
  time: string;
  image: string;
  hint: string;
}

interface TaskListProps {
  timeframe: Timeframe;
  tasks: Project[];
  activeTaskId: number | null;
  onTogglePlay: (taskId: number) => void;
  onUpdateTask: (taskId: number, newTitle: string, newDescription: string, newTime: string) => void;
  onDeleteTask: (taskId: number) => void;
}

const formatTime = (timeStr: string) => {
  const [hours = 0, minutes = 0, seconds = 0] = timeStr.split(/h|m|s/).map(s => parseInt(s.trim(), 10) || 0);
  const h = String(hours).padStart(2, '0');
  const m = String(minutes).padStart(2, '0');
  const s = String(seconds).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

const formSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  time: z.string().regex(/^\d+h \d+m \d+s$/, 'Time must be in "Xh Xm Xs" format'),
});

function TaskItem({
  item,
  isActive,
  onTogglePlay,
  onUpdate,
  onDelete,
}: {
  item: Project;
  isActive: boolean;
  onTogglePlay: (id: number) => void;
  onUpdate: (id: number, title: string, description: string, time: string) => void;
  onDelete: (id: number) => void;
}) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: { title: item.title, description: item.description, time: item.time },
  });

  const onSubmit = (data: { title: string; description: string; time: string }) => {
    onUpdate(item.id, data.title, data.description, data.time);
    setIsEditDialogOpen(false);
    reset(data);
  };

  return (
    <Card className={cn("overflow-hidden bg-card transition-all", isActive && "ring-2 ring-primary")}>
      <CardContent className="p-4 flex justify-between items-center">
        <div className="flex items-center gap-4 flex-grow">
          <div className="flex-grow">
            <p className="font-semibold text-lg">{item.title}</p>
            <p className="text-sm text-muted-foreground">{isActive ? formatTime(item.time) : item.description}</p>
            <Button variant="secondary" size="sm" className="mt-2" onClick={() => onTogglePlay(item.id)}>
              {isActive ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
              {isActive ? 'Pause' : 'Play'}
            </Button>
          </div>
        </div>
        <div className="flex items-center gap-2">
            <Image src={item.image} alt={item.title} width={80} height={80} className="rounded-md" data-ai-hint={item.hint} />
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
              <AlertDialog>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                      <MoreHorizontal />
                      <span className="sr-only">Options</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DialogTrigger asChild>
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                    </DialogTrigger>
                    <AlertDialogTrigger asChild>
                      <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </AlertDialogTrigger>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit Task</DialogTitle>
                     <DialogDescription>
                      Make changes to your task here. Click save when you're done.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <Label htmlFor="title">Title</Label>
                      <Input id="title" {...register('title')} />
                      {errors.title && (
                        <p className="text-destructive text-sm mt-1">
                          {errors.title.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Input id="description" {...register('description')} />
                      {errors.description && (
                        <p className="text-destructive text-sm mt-1">
                          {errors.description.message}
                        </p>
                      )}
                    </div>
                     <div>
                      <Label htmlFor="time">Time</Label>
                      <Input id="time" {...register('time')} />
                      {errors.time && (
                        <p className="text-destructive text-sm mt-1">
                          {errors.time.message}
                        </p>
                      )}
                    </div>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button type="button" variant="outline">
                          Cancel
                        </Button>
                      </DialogClose>
                      <Button type="submit">Save</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>

                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete the task.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => onDelete(item.id)}>
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </Dialog>
        </div>
      </CardContent>
    </Card>
  );
}


export function TaskList({ timeframe, tasks, activeTaskId, onTogglePlay, onUpdateTask, onDeleteTask }: TaskListProps) {
  const weeklyTasks = projectData.weekly;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Today</h2>
        <div className="space-y-4">
          {tasks.map((item) => (
            <TaskItem
              key={item.id}
              item={item}
              isActive={activeTaskId === item.id}
              onTogglePlay={onTogglePlay}
              onUpdate={onUpdateTask}
              onDelete={onDeleteTask}
            />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">This Week</h2>
        <div className="space-y-4">
          {weeklyTasks.map((item) => (
            <Card key={item.id} className="overflow-hidden bg-card">
              <CardContent className="p-4 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="flex-grow">
                    <p className="font-semibold text-lg">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    <Button variant="link" className="p-0 h-auto text-primary text-base">{item.time}</Button>
                  </div>
                </div>
                 <Image src={item.image} alt={item.title} width={80} height={80} className="rounded-md" data-ai-hint={item.hint} />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
