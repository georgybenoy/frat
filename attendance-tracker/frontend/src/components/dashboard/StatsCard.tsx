import React from 'react';
import { Card } from '../common/Card';
import { cn } from '../ui/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  bgColor: 'blue' | 'green' | 'red' | 'yellow';
  icon?: React.ReactNode;
}

export const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  bgColor, 
  icon 
}) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200'
  };

  return (
    <Card className={cn('border', colorClasses[bgColor])}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-75 mb-1">{title}</p>
          <p className="text-3xl font-medium">{value}</p>
        </div>
        {icon && (
          <div className="opacity-50">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
};