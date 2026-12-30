import React from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverable?: boolean;
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  hoverable = false,
  className = '',
  ...rest
}) => {
  return (
    <div
      className={`glass-card ${
        hoverable
          ? 'transition-all duration-300 hover:bg-glass-hover hover:border-accent-secondary/35 hover:shadow-glow'
          : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};
