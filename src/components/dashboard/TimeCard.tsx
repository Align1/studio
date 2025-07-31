import type { FC } from 'react';
import type { LucideProps } from 'lucide-react';
import { MoreHorizontal } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Timeframe, TimeframeData } from '@/data/time-data';
import { cn } from '@/lib/utils';

interface TimeCardProps {
  title: string;
  icon: FC<LucideProps>;
  bgColor: string;
  timeframeData: TimeframeData;
  timeframe: Timeframe;
}

export const TimeCard: FC<TimeCardProps> = ({ title, icon: Icon, bgColor, timeframeData, timeframe }) => {
  const previousTextMap: Record<Timeframe, string> = {
    daily: 'Yesterday',
    weekly: 'Last Week',
    monthly: 'Last Month',
  };

  return (
    <Card className="w-full shadow-lg overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2">
      <CardHeader style={{ backgroundColor: bgColor }} className="h-20 relative overflow-hidden">
        <Icon className="absolute -top-2 right-4 w-20 h-20 text-black/20" />
      </CardHeader>
      <CardContent className="p-6 space-y-2 transition-colors duration-300 hover:bg-muted cursor-pointer flex flex-col flex-grow">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-medium">{title}</CardTitle>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
            <MoreHorizontal />
            <span className="sr-only">Options</span>
          </Button>
        </div>
        <div key={timeframe} className={cn('animate-in fade-in duration-500', 'lg:space-y-2 flex-grow flex flex-col justify-center')}>
          <p className="text-3xl lg:text-5xl font-light">{timeframeData.current}hrs</p>
          <p className="text-sm text-muted-foreground">
            {previousTextMap[timeframe]} - {timeframeData.previous}hrs
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
