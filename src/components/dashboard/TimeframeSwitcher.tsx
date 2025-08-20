'use client';

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import type { Timeframe } from '@/data/time-data';

interface TimeframeSwitcherProps {
  selected: Timeframe;
  onSelect: (value: Timeframe) => void;
}

const timeframes: Timeframe[] = ['daily', 'weekly', 'monthly'];

export function TimeframeSwitcher({ selected, onSelect }: TimeframeSwitcherProps) {
  return (
    <ToggleGroup
      type="single"
      value={selected}
      onValueChange={(value: Timeframe) => value && onSelect(value)}
      className="w-full justify-between"
    >
      {timeframes.map((tf) => (
        <ToggleGroupItem
          key={tf}
          value={tf}
          aria-label={`Select ${tf}`}
          className="capitalize flex-1 data-[state=on]:bg-card text-muted-foreground data-[state=on]:text-foreground"
        >
          {tf}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
