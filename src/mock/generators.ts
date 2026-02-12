import type { Insight, ResearcherInsight, InstitutionInsight, ActionBeam, MetricData, EntityType, InsightType } from '../types';

/**
 * Mock data generators for different entity types
 * Useful for demos, prototyping, and testing
 */

export const generateResearcherInsight = (overrides?: Partial<ResearcherInsight>): ResearcherInsight => {
  return {
    id: `insight-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    type: 'trend',
    entityType: 'researcher',
    entityId: 'researcher-12345',
    entityName: 'Dr. Sarah Chen',
    researcherId: 'researcher-12345',
    researcherName: 'Dr. Sarah Chen',
    affiliation: 'Stanford University',
    h_index: 42,
    citationCount: 8234,
    title: 'Emerging research trajectory in AI safety',
    summary: 'Dr. Chen has shown a significant shift towards AI safety research in the past 18 months, with 12 new publications in this area. This represents a 200% increase compared to the previous period.',
    confidence: 0.87,
    generatedAt: new Date(),
    metrics: [
      {
        label: 'Publications (18mo)',
        value: 12,
        trend: 'up',
        trendValue: 200,
        context: 'vs. previous 18 months',
      },
      {
        label: 'Citation Impact',
        value: 156,
        unit: 'citations',
        trend: 'up',
        trendValue: 45,
        context: 'Field-weighted citation impact: 2.3x average',
      },
      {
        label: 'Collaboration Score',
        value: 78,
        trend: 'stable',
        context: '12 unique co-authors',
      },
    ],
    actionBeams: [
      {
        id: 'action-1',
        type: 'explore',
        label: 'View Publications',
        description: 'See all AI safety publications',
        action: '/researcher/12345/publications?topic=ai-safety',
        icon: '📄',
        primary: true,
      },
      {
        id: 'action-2',
        type: 'compare',
        label: 'Compare with Peers',
        description: 'Benchmark against similar researchers',
        action: '/researcher/12345/compare',
        icon: '⚖️',
      },
      {
        id: 'action-3',
        type: 'dive-deeper',
        label: 'Collaboration Network',
        description: 'Explore co-author relationships',
        action: '/researcher/12345/network',
        icon: '🔗',
      },
    ],
    ...overrides,
  };
};

export const generateInstitutionInsight = (overrides?: Partial<InstitutionInsight>): InstitutionInsight => {
  return {
    id: `insight-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    type: 'impact',
    entityType: 'institution',
    entityId: 'inst-67890',
    entityName: 'MIT',
    institutionId: 'inst-67890',
    institutionName: 'Massachusetts Institute of Technology',
    country: 'United States',
    ranking: 3,
    researcherCount: 1245,
    title: 'Leading in quantum computing research output',
    summary: 'MIT has published 45% more quantum computing papers than the next closest institution in the past 2 years, with particularly strong growth in quantum error correction.',
    confidence: 0.92,
    generatedAt: new Date(),
    metrics: [
      {
        label: 'Quantum Publications',
        value: 387,
        trend: 'up',
        trendValue: 34,
        context: '2-year total',
      },
      {
        label: 'Field Citation Percentile',
        value: 94,
        unit: '%',
        trend: 'up',
        trendValue: 3,
        context: 'Top 6% globally',
      },
      {
        label: 'Industry Collaborations',
        value: 28,
        trend: 'up',
        trendValue: 65,
        context: 'With major tech companies',
      },
    ],
    actionBeams: [
      {
        id: 'action-1',
        type: 'explore',
        label: 'View Research Output',
        action: '/institution/67890/publications?field=quantum',
        icon: '🔬',
        primary: true,
      },
      {
        id: 'action-2',
        type: 'compare',
        label: 'Compare Institutions',
        action: '/institution/67890/benchmark',
        icon: '📊',
      },
      {
        id: 'action-3',
        type: 'export',
        label: 'Export Report',
        action: '/institution/67890/export',
        icon: '💾',
      },
    ],
    ...overrides,
  };
};

export const generateCountryInsight = (entityName: string = 'Singapore'): Insight => {
  return {
    id: `insight-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    type: 'emerging',
    entityType: 'country',
    entityId: 'country-sg',
    entityName,
    title: 'Rapid growth in biotech research investment',
    summary: `${entityName} has increased biotech R&D funding by 180% over the past 3 years, leading to a surge in high-impact publications and international collaborations.`,
    confidence: 0.79,
    generatedAt: new Date(),
    metrics: [
      {
        label: 'R&D Investment Growth',
        value: 180,
        unit: '%',
        trend: 'up',
        context: '3-year change',
      },
      {
        label: 'Publications',
        value: 2341,
        trend: 'up',
        trendValue: 89,
        context: 'Biotech & life sciences',
      },
      {
        label: 'International Collaboration',
        value: 67,
        unit: '%',
        trend: 'up',
        trendValue: 12,
        context: 'Papers with foreign co-authors',
      },
    ],
    actionBeams: [
      {
        id: 'action-1',
        type: 'explore',
        label: 'View Country Profile',
        action: '/country/sg',
        icon: '🌏',
        primary: true,
      },
      {
        id: 'action-2',
        type: 'related',
        label: 'Top Institutions',
        action: '/country/sg/institutions',
        icon: '🏛️',
      },
    ],
  };
};

export const generatePublicationInsight = (): Insight => {
  return {
    id: `insight-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    type: 'impact',
    entityType: 'publication',
    entityId: 'pub-arxiv-2401-12345',
    entityName: 'Attention Is All You Need (2017)',
    title: 'Exceptionally high and sustained citation impact',
    summary: 'This seminal paper on transformer architecture continues to accumulate citations at an accelerating rate, now exceeding 95,000 total citations with no signs of declining impact.',
    confidence: 0.95,
    generatedAt: new Date(),
    metrics: [
      {
        label: 'Total Citations',
        value: 95234,
        trend: 'up',
        trendValue: 23,
        context: 'Last 12 months: +18,000',
      },
      {
        label: 'Citation Velocity',
        value: 1500,
        unit: 'citations/mo',
        trend: 'up',
        trendValue: 15,
      },
      {
        label: 'Field Impact',
        value: 99.9,
        unit: '%ile',
        trend: 'stable',
        context: 'Top 0.1% in computer science',
      },
    ],
    actionBeams: [
      {
        id: 'action-1',
        type: 'explore',
        label: 'View Publication',
        action: '/publication/arxiv-2401-12345',
        icon: '📑',
        primary: true,
      },
      {
        id: 'action-2',
        type: 'related',
        label: 'Citing Papers',
        action: '/publication/arxiv-2401-12345/citations',
        icon: '🔗',
      },
    ],
  };
};

export const generateMockInsights = (count: number = 5, entityType?: EntityType): Insight[] => {
  const insights: Insight[] = [];
  const types: InsightType[] = ['trend', 'collaboration', 'impact', 'emerging', 'comparison'];
  
  for (let i = 0; i < count; i++) {
    const type = entityType || (['researcher', 'institution', 'country', 'publication'] as EntityType[])[i % 4];
    
    let insight: Insight;
    switch (type) {
      case 'researcher':
        insight = generateResearcherInsight({ 
          type: types[i % types.length],
          confidence: 0.6 + (Math.random() * 0.4),
        });
        break;
      case 'institution':
        insight = generateInstitutionInsight({ 
          type: types[i % types.length],
          confidence: 0.6 + (Math.random() * 0.4),
        });
        break;
      case 'country':
        insight = generateCountryInsight();
        break;
      case 'publication':
        insight = generatePublicationInsight();
        break;
      default:
        insight = generateResearcherInsight();
    }
    
    insights.push(insight);
  }
  
  return insights;
};
