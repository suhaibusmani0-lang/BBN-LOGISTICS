import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SectionDividerProps {
  variant?: 'wave' | 'curve' | 'diagonal' | 'tilt';
  flip?: boolean;
  color?: string;
  className?: string;
}

export default function SectionDivider({
  variant = 'wave',
  flip = false,
  color = 'var(--navy,#030b1a)',
  className,
}: SectionDividerProps) {
  
  const getPath = () => {
    switch (variant) {
      case 'curve':
        return <path d="M0,0 Q600,100 1200,0 L1200,100 L0,100 Z" fill={color} />;
      case 'diagonal':
        return <path d="M0,100 L1200,0 L1200,100 Z" fill={color} />;
      case 'tilt':
        return <path d="M0,0 L1200,100 L0,100 Z" fill={color} />;
      case 'wave':
      default:
        return (
          <path 
            d="M0,50 C150,100 350,0 600,50 C850,100 1050,0 1200,50 L1200,100 L0,100 Z" 
            fill={color} 
          />
        );
    }
  };

  return (
    <div 
      className={cn(
        "w-full overflow-hidden leading-none",
        flip ? "rotate-180" : "",
        className
      )}
      style={{ height: '80px' }}
    >
      <svg
        viewBox="0 0 1200 100"
        preserveAspectRatio="none"
        className="w-full h-full block"
        xmlns="http://www.w3.org/2000/svg"
      >
        {getPath()}
      </svg>
    </div>
  );
}
