import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50",
          {
            'bg-primary text-on-primary hover:bg-primary/90': variant === 'primary',
            'bg-secondary-container text-on-secondary-container hover:bg-secondary-container/80': variant === 'secondary',
            'border border-outline bg-transparent hover:bg-surface-container': variant === 'outline',
            'hover:bg-surface-container text-on-surface': variant === 'ghost',
            'h-9 px-4 py-2 text-sm': size === 'sm',
            'h-11 px-8 py-2': size === 'md',
            'h-14 px-10 py-3 text-lg': size === 'lg',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
