import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface EmptyAction {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  icon?: LucideIcon;
}

interface EmptyProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: EmptyAction;
  compact?: boolean;
  className?: string;
}

export default function Empty({
  icon: Icon,
  title,
  description,
  action,
  compact = false,
  className,
}: EmptyProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center',
        compact ? 'py-8' : 'py-20',
        className
      )}
    >
      {Icon && (
        <div
          className={cn(
            'flex items-center justify-center rounded-full bg-brown-50 mb-4',
            compact ? 'w-12 h-12' : 'w-16 h-16'
          )}
        >
          <Icon
            className={cn(
              'text-brown-300',
              compact ? 'w-6 h-6' : 'w-8 h-8'
            )}
          />
        </div>
      )}
      <p
        className={cn(
          'font-medium text-brown-500',
          compact ? 'text-sm' : 'text-base'
        )}
      >
        {title}
      </p>
      {description && (
        <p
          className={cn(
            'text-brown-400 mt-2 max-w-xs',
            compact ? 'text-xs' : 'text-sm'
          )}
        >
          {description}
        </p>
      )}
      {action && (
        <button
          onClick={action.onClick}
          className={cn(
            'mt-5 inline-flex items-center gap-1.5 font-medium rounded-xl transition-all',
            compact ? 'px-4 py-2 text-sm' : 'px-5 py-2.5 text-sm',
            action.variant === 'secondary'
              ? 'bg-white text-brown-600 border border-brown-200 hover:bg-brown-50'
              : 'bg-gradient-to-r from-brown-500 to-brown-600 text-white shadow-md hover:shadow-lg hover:from-brown-600 hover:to-brown-700'
          )}
        >
          {action.icon && <action.icon className={cn(compact ? 'w-4 h-4' : 'w-4.5 h-4.5')} />}
          {action.label}
        </button>
      )}
    </div>
  );
}
