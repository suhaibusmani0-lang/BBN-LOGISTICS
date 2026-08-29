'use client';
import { ReactNode } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  from?: string;
  to?: string;
  animate?: boolean;
}

export default function GradientText({
  children,
  className,
  from = 'var(--teal,#00e5c3)',
  to = 'var(--teal2,#5bfce0)',
  animate = false,
}: GradientTextProps) {
  return (
    <span
      className={cn(
        "bg-clip-text text-transparent w-fit inline-block",
        animate && "animate-shimmer bg-[length:200%_auto]",
        className
      )}
      style={{
        backgroundImage: animate 
          ? `linear-gradient(to right, ${from}, ${to}, ${from})` 
          : `linear-gradient(to right, ${from}, ${to})`,
      }}
    >
      {children}
      {animate && (
        <style jsx global>{`
          @keyframes shimmer {
            0% {
              background-position: 0% center;
            }
            100% {
              background-position: -200% center;
            }
          }
          .animate-shimmer {
            animation: shimmer 3s linear infinite;
          }
        `}</style>
      )}
    </span>
  );
}
