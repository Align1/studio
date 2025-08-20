import type { FC } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Timeframe } from '@/data/time-data';
import { cn } from '@/lib/utils';

interface ProfileCardProps {
  selectedTimeframe: Timeframe;
  setTimeframe: (timeframe: Timeframe) => void;
}

const timeframes: Timeframe[] = ['daily', 'weekly', 'monthly'];

export const ProfileCard: FC<ProfileCardProps> = ({ selectedTimeframe, setTimeframe }) => {
  return (
    <Card className="w-full h-full overflow-hidden shadow-lg bg-card">
      <div className="bg-primary p-8">
        <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-6">
          <Avatar className="h-20 w-20 border-4 border-primary-foreground/50">
            <AvatarImage src="https://placehold.co/100x100.png" alt="Jeremy Robson" data-ai-hint="profile person" />
            <AvatarFallback>JR</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm text-primary-foreground/80">Report for</p>
            <h1 className="text-2xl lg:text-4xl font-light text-primary-foreground">Jeremy Robson</h1>
          </div>
        </div>
      </div>
      <CardContent className="p-8 flex justify-between lg:flex-col lg:items-start lg:gap-4">
        {timeframes.map((tf) => (
          <Button
            key={tf}
            variant="ghost"
            onClick={() => setTimeframe(tf)}
            className={cn(
              'capitalize text-lg text-muted-foreground hover:text-foreground',
              selectedTimeframe === tf && 'text-foreground'
            )}
            aria-pressed={selectedTimeframe === tf}
          >
            {tf}
          </Button>
        ))}
      </CardContent>
    </Card>
  );
};
