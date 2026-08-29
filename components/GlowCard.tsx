'use client';
import { ReactNode, ElementType } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  as?: 'div' | 'article' | 'a';
  href?: string;
}

export default function GlowCard({
  children,
  className,
  glowColor = 'var(--teal)',
  as: Component = 'div',
  ...props
}: GlowCardProps) {
  return (
    <Component
      className={cn(
        "group relative rounded-[24px] bg-[var(--surface,#0f172a)] p-[28px] overflow-hidden backdrop-blur-sm",
        "border border-white/5",
        "transition-all duration-300 hover:shadow-2xl hover:-translate-y-1",
        className
      )}
      {...props}
    >
      {/* Animated gradient border simulation */}
      <div 
        className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[24px]"
        style={{
          background: `conic-gradient(from 180deg at 50% 50%, var(--teal,#00e5c3) 0deg, var(--electric,#6366f1) 90deg, var(--amber,#ff9f1c) 180deg, var(--teal,#00e5c3) 360deg)`,
          padding: '1px',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          animation: 'spinSlow 4s linear infinite',
        }}
      />
      {/* Subtle inner glow */}
      <div 
        className="absolute inset-0 z-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${glowColor} 0%, transparent 70%)`
        }}
      />
      
      <div className="relative z-10 h-full w-full">
        {children}
      </div>

    </Component>
  );
}
