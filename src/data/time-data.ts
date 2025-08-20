import type { FC } from 'react';
import type { LucideProps } from 'lucide-react';
import { Briefcase, Dumbbell, Gamepad2, Heart, BookOpen, Users } from 'lucide-react';

export type Timeframe = 'daily' | 'weekly' | 'monthly';

export interface TimeframeData {
  current: number;
  previous: number;
}

export interface TimeTrackingItem {
  title: string;
  description: string;
  icon: FC<LucideProps>;
  color: string;
  timeframes: {
    [key in Timeframe]: TimeframeData;
  };
}

export const timeData: TimeTrackingItem[] = [
  {
    title: 'Work',
    description: 'Software Development',
    icon: Briefcase,
    color: '#ff8c66', // Soft Orange
    timeframes: {
      daily: {
        current: 5,
        previous: 7,
      },
      weekly: {
        current: 32,
        previous: 36,
      },
      monthly: {
        current: 103,
        previous: 128,
      },
    },
  },
  {
    title: 'Play',
    description: 'Video Games',
    icon: Gamepad2,
    color: '#56c2e6', // Soft Blue
    timeframes: {
      daily: {
        current: 1,
        previous: 2,
      },
      weekly: {
        current: 10,
        previous: 8,
      },
      monthly: {
        current: 23,
        previous: 29,
      },
    },
  },
  {
    title: 'Study',
    description: 'React & TypeScript',
    icon: BookOpen,
    color: '#ff5c7c', // Light Red
    timeframes: {
      daily: {
        current: 0,
        previous: 1,
      },
      weekly: {
        current: 4,
        previous: 7,
      },
      monthly: {
        current: 13,
        previous: 19,
      },
    },
  },
  {
    title: 'Exercise',
    description: 'Gym Session',
    icon: Dumbbell,
    color: '#4acf81', // Lime Green
    timeframes: {
      daily: {
        current: 1,
        previous: 1,
      },
      weekly: {
        current: 4,
        previous: 5,
      },
      monthly: {
        current: 11,
        previous: 18,
      },
    },
  },
  {
    title: 'Social',
    description: 'Dinner with friends',
    icon: Users,
    color: '#7536d3', // Violet
    timeframes: {
      daily: {
        current: 1,
        previous: 3,
      },
      weekly: {
        current: 5,
        previous: 10,
      },
      monthly: {
        current: 21,
        previous: 23,
      },
    },
  },
  {
    title: 'Self Care',
    description: 'Meditation',
    icon: Heart,
    color: '#f1c65b', // Soft Yellow
    timeframes: {
      daily: {
        current: 0,
        previous: 1,
      },
      weekly: {
        current: 2,
        previous: 2,
      },
      monthly: {
        current: 7,
        previous: 11,
      },
    },
  },
];
