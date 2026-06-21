import React from 'react';
import { HiOutlineArrowTrendingDown, HiOutlineArrowTrendingUp, HiOutlineCheckCircle, HiOutlineChartBar } from 'react-icons/hi2';
import { resolveIcon } from '../utils/iconMap';

const EnhancedKpiCard = ({ 
  title, 
  value, 
  icon, 
  trend, 
  trendValue, 
  variant = 'default',
  bgColor = 'surface-container-lowest'
}) => {
  const Icon = resolveIcon(icon);
  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return 'text-tertiary-container bg-tertiary-fixed-dim/30';
      case 'down': return 'text-error bg-error-container/30';
      case 'neutral': return 'text-secondary bg-surface-container-high/30';
      default: return 'text-secondary bg-surface-container-high/30';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return HiOutlineArrowTrendingUp;
      case 'down': return HiOutlineArrowTrendingDown;
      case 'neutral': return HiOutlineCheckCircle;
      default: return HiOutlineChartBar;
    }
  };

  const isSpecialCard = variant === 'special';

  return (
    <div className={`p-8 ${isSpecial ? bgColor : 'bg-surface-container-lowest'} rounded-xl relative overflow-hidden group transition-all duration-300 hover:shadow-lg`}>
      {/* Background Icon */}
      <div className="absolute -left-4 -top-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
        <Icon className="w-24 h-24" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <p className="text-secondary text-[11px] font-bold tracking-[0.1em] uppercase mb-2">
          {title}
        </p>
        
        <h3 className={`text-4xl font-headline font-extrabold mb-1 ${
          isSpecial ? 'text-white' : 'text-primary'
        }`}>
          {value}
        </h3>

        {/* Trend Indicator */}
        {trend && (
          <div className={`flex items-center gap-1.5 text-xs font-semibold px-2 py-0.5 rounded-full w-fit ${getTrendColor(trend)}`}>
            {React.createElement(getTrendIcon(trend), { className: 'w-4 h-4' })}
            {trendValue}
          </div>
        )}
      </div>

      {/* Special Card Gradient Overlay */}
      {isSpecial && (
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 to-transparent"></div>
      )}
    </div>
  );
};

export default EnhancedKpiCard;
