"use client";

import { useState, useEffect, type FC } from 'react';
import { Card } from '@/components/ui/card';

interface TimerProps {
  initialMinutes: number;
  onComplete: () => void;
  isRunning: boolean;
}

const Timer: FC<TimerProps> = ({ initialMinutes, onComplete, isRunning }) => {
  const [seconds, setSeconds] = useState(initialMinutes * 60);
  const [hasCompleted, setHasCompleted] = useState(false);

  useEffect(() => {
    setSeconds(initialMinutes * 60);
    setHasCompleted(false);
  }, [initialMinutes]);

  useEffect(() => {
    if (!isRunning) {
      return;
    }
    
    if (seconds <= 0 && !hasCompleted) {
      setHasCompleted(true);
      onComplete();
      return;
    }

    if (seconds <= 0) return;

    const intervalId = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [seconds, isRunning, onComplete, hasCompleted]);

  const formatTime = (timeInSeconds: number) => {
    const mins = Math.floor(timeInSeconds / 60);
    const secs = timeInSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <Card className="bg-accent/20 border-accent/50 p-2 text-center w-32">
        <p className="font-mono text-2xl font-bold text-accent-foreground tracking-widest">
            {formatTime(seconds)}
        </p>
    </Card>
  );
};

export default Timer;
