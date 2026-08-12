import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  iconColor?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
}

export function StatCard({ title, value, subtitle, icon: Icon, iconColor = 'text-gold', trend, trendValue }: StatCardProps) {
  return (
    <div className="bg-bg-surface border border-border-subtle rounded-xl p-5 hover:border-border-default transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-9 h-9 rounded-lg bg-bg-elevated border border-border-subtle flex items-center justify-center ${iconColor}`}>
          <Icon className="w-4.5 h-4.5" />
        </div>
        {trend && (
          <span className={`
            text-xs px-2 py-0.5 rounded-full border
            ${trend === 'up' ? 'text-success bg-success/10 border-success/30' : ''}
            ${trend === 'down' ? 'text-error bg-error/10 border-error/30' : ''}
            ${trend === 'neutral' ? 'text-text-muted bg-text-muted/10 border-text-muted/30' : ''}
          `}>
            {trendValue}
          </span>
        )}
      </div>
      <div className="text-2xl font-bold text-text-primary">{value}</div>
      <div className="text-xs text-text-muted mt-1">{title}</div>
      {subtitle && <div className="text-xs text-text-muted mt-0.5">{subtitle}</div>}
    </div>
  );
}
