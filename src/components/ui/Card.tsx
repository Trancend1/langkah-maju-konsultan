import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'muted';
}

export default function Card({ children, className, variant = 'default' }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-gray-300 p-6',
        variant === 'default' && 'bg-white',
        variant === 'muted' && 'bg-gray-50',
        className
      )}
    >
      {children}
    </div>
  );
}
