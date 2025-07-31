'use client';

import { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RefreshCw, Coffee, BrainCircuit } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

type TimerMode = 'pomodoro' | 'shortBreak' | 'longBreak';

const TIME_SETTINGS = {
  pomodoro: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

export function PomodoroTimer() {
  const [mode, setMode] = useState<TimerMode>('pomodoro');
  const [time, setTime] = useState(TIME_SETTINGS[mode]);
  const [isActive, setIsActive] = useState(false);
  const [pomodoros, setPomodoros] = useState(0);

  const switchMode = useCallback((newMode: TimerMode) => {
    setIsActive(false);
    setMode(newMode);
    setTime(TIME_SETTINGS[newMode]);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((t) => t - 1);
      }, 1000);
    } else if (time === 0) {
      if (mode === 'pomodoro') {
        const newPomodoros = pomodoros + 1;
        setPomodoros(newPomodoros);
        if (newPomodoros % 4 === 0) {
          switchMode('longBreak');
        } else {
          switchMode('shortBreak');
        }
      } else {
        switchMode('pomodoro');
      }
      // Play a sound
      const audio = new Audio('/sounds/notification.mp3');
      audio.play().catch(() => {});
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isActive, time, mode, pomodoros, switchMode]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTime(TIME_SETTINGS[mode]);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((TIME_SETTINGS[mode] - time) / TIME_SETTINGS[mode]) * 100;

  const modeConfig = {
    pomodoro: {
      label: 'Pomodoro',
      icon: <BrainCircuit className="w-4 h-4 sm:w-5 sm:h-5" />,
      color: 'bg-destructive',
    },
    shortBreak: {
      label: 'Short Break',
      icon: <Coffee className="w-4 h-4 sm:w-5 sm:h-5" />,
      color: 'bg-primary',
    },
    longBreak: {
      label: 'Long Break',
      icon: <Coffee className="w-4 h-4 sm:w-5 sm:h-5" />,
      color: 'bg-green-500',
    },
  };

  return (
    <Card className="w-full h-full flex flex-col items-center justify-center shadow-lg p-4 sm:p-6">
      <CardHeader className="text-center w-full pt-0">
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {Object.keys(TIME_SETTINGS).map((m) => (
            <Button
              key={m}
              variant={mode === m ? 'default' : 'outline'}
              onClick={() => switchMode(m as TimerMode)}
              className={cn(mode === m ? modeConfig[m as TimerMode].color : '', "hover:opacity-80 text-xs sm:text-sm px-2 sm:px-4 py-1 sm:py-2")}
            >
              {modeConfig[m as TimerMode].icon}
              <span className="ml-1 sm:ml-2">{modeConfig[m as TimerMode].label}</span>
            </Button>
          ))}
        </div>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center flex-grow w-full px-0 sm:px-6 pb-0">
        <div className="relative w-40 h-40 sm:w-48 sm:h-48 flex items-center justify-center">
          <Progress value={progress} className="absolute w-full h-full rounded-full" />
          <div className="absolute text-4xl sm:text-5xl font-bold text-foreground">
            {formatTime(time)}
          </div>
        </div>
        <div className="flex gap-4 mt-4 sm:mt-6">
          <Button onClick={toggleTimer} size="lg" className="px-6 py-4 sm:px-8 sm:py-6 text-lg sm:text-xl">
            {isActive ? <Pause className="w-6 h-6 sm:w-8 sm:h-8" /> : <Play className="w-6 h-6 sm:w-8 sm:h-8" />}
            <span className="sr-only">{isActive ? 'Pause' : 'Play'}</span>
          </Button>
          <Button onClick={resetTimer} variant="outline" size="lg" className="px-6 py-4 sm:px-8 sm:py-6">
            <RefreshCw className="w-6 h-6 sm:w-8 sm:h-8" />
            <span className="sr-only">Reset</span>
          </Button>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Pomodoros completed: {pomodoros}</p>
      </CardContent>
    </Card>
  );
}
