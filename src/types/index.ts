/**
 * Core types for Smart Insights UI
 */

export type EntityType = 
  | 'researcher'
  | 'institution'
  | 'country'
  | 'publication'
  | 'research-area'
  | 'journal';

export type InsightType =
  | 'trend'
  | 'collaboration'
  | 'impact'
  | 'emerging'
  | 'comparison'
  | 'milestone'
  | 'recommendation';

export type ActionBeamType =
  | 'explore'
  | 'compare'
  | 'export'
  | 'share'
  | 'dive-deeper'
  | 'related';

/**
 * Core insight data structure
 */
export interface Insight {
  id: string;
  type: InsightType;
  entityType: EntityType;
  entityId: string;
  entityName: string;
  title: string;
  summary: string;
  confidence: number; // 0-1
  generatedAt: Date;
  metrics?: MetricData[];
  actionBeams?: ActionBeam[];
  sources?: string[];
}

/**
 * Metric data for visualization
 */
export interface MetricData {
  label: string;
  value: number;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: number;
  context?: string;
}

/**
 * Action beam for user interaction
 */
export interface ActionBeam {
  id: string;
  type: ActionBeamType;
  label: string;
  description?: string;
  action: string; // URL or action identifier
  icon?: string;
  primary?: boolean;
}

/**
 * Insight generation context
 */
export interface InsightContext {
  entityType: EntityType;
  entityId: string;
  timeRange?: {
    start: Date;
    end: Date;
  };
  includeTypes?: InsightType[];
  excludeTypes?: InsightType[];
  maxInsights?: number;
}

/**
 * Researcher-specific insight
 */
export interface ResearcherInsight extends Insight {
  entityType: 'researcher';
  researcherId: string;
  researcherName: string;
  affiliation?: string;
  h_index?: number;
  citationCount?: number;
}

/**
 * Institution-specific insight
 */
export interface InstitutionInsight extends Insight {
  entityType: 'institution';
  institutionId: string;
  institutionName: string;
  country?: string;
  ranking?: number;
  researcherCount?: number;
}

/**
 * Component prop types
 */
export interface InsightCardProps {
  insight: Insight;
  onActionClick?: (action: ActionBeam) => void;
  compact?: boolean;
  showMetrics?: boolean;
  showActions?: boolean;
}

export interface ActionBeamListProps {
  actions: ActionBeam[];
  onActionClick?: (action: ActionBeam) => void;
  layout?: 'horizontal' | 'vertical';
}

export interface MetricDisplayProps {
  metrics: MetricData[];
  layout?: 'grid' | 'list';
  showTrends?: boolean;
}
