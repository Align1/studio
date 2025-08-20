
import type { FC } from 'react';
import { useState } from 'react';
import type { LucideProps } from 'lucide-react';
import { MoreHorizontal, Edit, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Timeframe, TimeframeData } from '@/data/time-data';
import { cn } from '@/lib/utils';
import { time } from 'console';

interface TimeCardProps {
  title: string;
  description: string;
  icon: FC<LucideProps>;
  bgColor: string;
  timeframeData: TimeframeData;
  timeframe: Timeframe;
  onUpdate: (taskId: string, newDescription: string) => void;
  onDelete: (taskId: string) => void;
}

const formSchema = z.object({
  description: z.string().min(1, 'Description is required'),
});

export const TimeCard: FC<TimeCardProps> = ({
  title,
  description,
  icon: Icon,
  bgColor,
  timeframeData,
  timeframe,
  onUpdate,
  onDelete,
}) => {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: { description },
  });

  const previousTextMap: Record<Timeframe, string> = {
    daily: 'Yesterday',
    weekly: 'Last Week',
    monthly: 'Last Month',
  };

  const onSubmit = (data: { description: string }) => {
    onUpdate(title, data.description);
    setIsEditDialogOpen(false);
    reset({ description: data.description });
  };

  return (
    <Card className="w-full shadow-lg overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2 flex flex-col">
      <CardHeader
        style={{ backgroundColor: bgColor }}
        className="h-20 relative overflow-hidden"
      >
        <Icon className="absolute -top-2 right-4 w-20 h-20 text-black/20" />
      </CardHeader>
      <CardContent className="p-6 space-y-2 transition-colors duration-300 hover:bg-card/80 cursor-pointer flex flex-col flex-grow">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-medium">{title}</CardTitle>
          <AlertDialog>
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground"
                  >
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
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Input id="description" {...register('description')} />
                    {errors.description && (
                      <p className="text-destructive text-sm mt-1">
                        {errors.description.message}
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
                    This action cannot be undone. This will permanently delete
                    the task.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => onDelete(title)}>
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </Dialog>
          </AlertDialog>
        </div>
        <div
          key={timeframe}
          className={cn(
            'animate-in fade-in duration-500',
            'lg:space-y-2 flex-grow flex flex-col justify-center'
          )}
        >
          <p className="text-3xl lg:text-5xl font-light">
            {timeframeData.current}hrs
          </p>
          <p className="text-sm text-muted-foreground">
            {previousTextMap[timeframe]} - {timeframeData.previous}hrs
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
