'use client';

import { useEffect, useState } from 'react';

interface TimerProps {
  duration: number; // in minutes
  onTimeUp: () => void;
  isRunning: boolean;
}

export default function Timer({ duration, onTimeUp, isRunning }: TimerProps) {
  const [remaining, setRemaining] = useState(duration * 60);

  useEffect(() => {
    if (!isRunning) return;
    if (remaining <= 0) {
      onTimeUp();
      return;
    }
    const timer = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning, remaining, onTimeUp]);

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  const percentage = (remaining / (duration * 60)) * 100;
  const isLow = percentage < 20;

  return (
    <div className="flex items-center gap-3">
      <div className="relative h-1.5 w-32 overflow-hidden rounded-full bg-black/[0.06]">
        <div
          className={`absolute left-0 top-0 h-full rounded-full transition-all duration-1000 ${
            isLow ? 'bg-[#FF3B30]' : 'bg-[#2563EB]'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span
        className={`font-mono text-base font-semibold tabular-nums tracking-tight ${
          isLow ? 'text-[#FF3B30]' : 'text-[#1D1D1F]'
        }`}
      >
        {minutes}:{String(seconds).padStart(2, '0')}
      </span>
    </div>
  );
}
