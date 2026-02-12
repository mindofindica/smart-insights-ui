import React from 'react';
import type { MetricDisplayProps, MetricData } from '../types';
import './MetricDisplay.css';

/**
 * MetricDisplay - Renders metrics with optional trend indicators
 * 
 * Supports multiple layouts and trend visualization
 */
export const MetricDisplay: React.FC<MetricDisplayProps> = ({
  metrics,
  layout = 'grid',
  showTrends = true,
}) => {
  const formatValue = (metric: MetricData): string => {
    const formatted = metric.value.toLocaleString();
    return metric.unit ? `${formatted} ${metric.unit}` : formatted;
  };

  const getTrendIcon = (trend?: 'up' | 'down' | 'stable'): string => {
    switch (trend) {
      case 'up': return '↗';
      case 'down': return '↘';
      case 'stable': return '→';
      default: return '';
    }
  };

  const getTrendClass = (trend?: 'up' | 'down' | 'stable'): string => {
    return trend ? `trend-${trend}` : '';
  };

  return (
    <div className={`metric-display ${layout}`}>
      {metrics.map((metric, index) => (
        <div key={index} className={`metric-item ${getTrendClass(metric.trend)}`}>
          <div className="metric-label">{metric.label}</div>
          <div className="metric-value-row">
            <span className="metric-value">{formatValue(metric)}</span>
            {showTrends && metric.trend && (
              <span className="metric-trend" title={metric.context}>
                {getTrendIcon(metric.trend)}
                {metric.trendValue && (
                  <span className="trend-value">
                    {metric.trendValue > 0 ? '+' : ''}{metric.trendValue}%
                  </span>
                )}
              </span>
            )}
          </div>
          {metric.context && (
            <div className="metric-context">{metric.context}</div>
          )}
        </div>
      ))}
    </div>
  );
};
