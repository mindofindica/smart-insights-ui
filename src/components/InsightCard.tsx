import React from 'react';
import type { InsightCardProps } from '../types';
import { ActionBeamList } from './ActionBeamList';
import { MetricDisplay } from './MetricDisplay';
import './InsightCard.css';

/**
 * InsightCard - Core component for displaying a single insight
 * 
 * Supports:
 * - All entity types (researcher, institution, country, etc.)
 * - Inline metrics display
 * - Action beams for user interaction
 * - Compact mode for lists
 * - Confidence indicator
 */
export const InsightCard: React.FC<InsightCardProps> = ({
  insight,
  onActionClick,
  compact = false,
  showMetrics = true,
  showActions = true,
}) => {
  const confidenceClass = insight.confidence >= 0.8 ? 'high' : insight.confidence >= 0.5 ? 'medium' : 'low';

  return (
    <div className={`insight-card ${compact ? 'compact' : ''} ${confidenceClass}`}>
      {/* Header */}
      <div className="insight-header">
        <div className="insight-meta">
          <span className="insight-type">{insight.type}</span>
          <span className="entity-type">{insight.entityType}</span>
          {insight.confidence < 1 && (
            <span className="confidence" title={`Confidence: ${Math.round(insight.confidence * 100)}%`}>
              {Math.round(insight.confidence * 100)}%
            </span>
          )}
        </div>
        <h3 className="insight-title">{insight.title}</h3>
        <p className="entity-name">{insight.entityName}</p>
      </div>

      {/* Summary */}
      <div className="insight-body">
        <p className="insight-summary">{insight.summary}</p>

        {/* Metrics */}
        {showMetrics && insight.metrics && insight.metrics.length > 0 && (
          <MetricDisplay 
            metrics={insight.metrics} 
            layout={compact ? 'list' : 'grid'}
            showTrends={!compact}
          />
        )}
      </div>

      {/* Action Beams */}
      {showActions && insight.actionBeams && insight.actionBeams.length > 0 && (
        <div className="insight-footer">
          <ActionBeamList
            actions={insight.actionBeams}
            onActionClick={onActionClick}
            layout="horizontal"
          />
        </div>
      )}

      {/* Timestamp */}
      <div className="insight-timestamp">
        Generated {new Date(insight.generatedAt).toLocaleString()}
      </div>
    </div>
  );
};
