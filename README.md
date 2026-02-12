# Smart Insights UI

React component library and design patterns for SciVal Smart Insights. Built to support the Smart Insights initiative at Elsevier, providing reusable UI components, TypeScript types, and mock data generators for rapid prototyping and development.

## Why This Exists

Smart Insights aims to surface AI-generated insights about research entities (researchers, institutions, countries, publications) within SciVal. This library provides:

1. **Reusable Components** — Battle-tested UI patterns for displaying insights
2. **Type Safety** — Comprehensive TypeScript definitions for insight data structures
3. **Mock Data** — Generators for prototyping without backend dependencies
4. **Design Consistency** — Shared visual language across all entity types
5. **Action Beams** — Interactive elements that drive user engagement

## Installation

```bash
npm install smart-insights-ui
# or
yarn add smart-insights-ui
```

## Quick Start

```tsx
import { InsightCard, generateResearcherInsight } from 'smart-insights-ui';

function MyComponent() {
  const insight = generateResearcherInsight();
  
  return (
    <InsightCard 
      insight={insight}
      onActionClick={(action) => console.log('Action:', action)}
    />
  );
}
```

## Components

### InsightCard

The primary component for displaying a single insight.

```tsx
<InsightCard
  insight={insight}
  onActionClick={(action) => handleAction(action)}
  compact={false}
  showMetrics={true}
  showActions={true}
/>
```

**Props:**
- `insight: Insight` — The insight data to display
- `onActionClick?: (action: ActionBeam) => void` — Handler for action clicks
- `compact?: boolean` — Compact display mode (default: false)
- `showMetrics?: boolean` — Display metric cards (default: true)
- `showActions?: boolean` — Display action beams (default: true)

### ActionBeamList

Displays interactive action buttons for an insight.

```tsx
<ActionBeamList
  actions={insight.actionBeams}
  onActionClick={(action) => navigate(action.action)}
  layout="horizontal"
/>
```

**Props:**
- `actions: ActionBeam[]` — List of actions
- `onActionClick?: (action: ActionBeam) => void` — Click handler
- `layout?: 'horizontal' | 'vertical'` — Layout direction (default: horizontal)

### MetricDisplay

Renders metrics with trend indicators.

```tsx
<MetricDisplay
  metrics={insight.metrics}
  layout="grid"
  showTrends={true}
/>
```

**Props:**
- `metrics: MetricData[]` — Array of metrics
- `layout?: 'grid' | 'list'` — Display layout (default: grid)
- `showTrends?: boolean` — Show trend arrows and values (default: true)

## Type Definitions

### Core Types

```typescript
type EntityType = 'researcher' | 'institution' | 'country' | 'publication' | 'research-area' | 'journal';
type InsightType = 'trend' | 'collaboration' | 'impact' | 'emerging' | 'comparison' | 'milestone' | 'recommendation';
type ActionBeamType = 'explore' | 'compare' | 'export' | 'share' | 'dive-deeper' | 'related';
```

### Insight Interface

```typescript
interface Insight {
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
```

See `src/types/index.ts` for complete type definitions.

## Mock Data Generators

For prototyping and demos:

```typescript
import { 
  generateResearcherInsight, 
  generateInstitutionInsight,
  generateCountryInsight,
  generatePublicationInsight,
  generateMockInsights
} from 'smart-insights-ui';

// Single insight
const researcher = generateResearcherInsight();
const institution = generateInstitutionInsight();

// Multiple insights
const insights = generateMockInsights(10); // Mixed entity types
const researcherInsights = generateMockInsights(5, 'researcher');
```

All generators support partial overrides:

```typescript
const customInsight = generateResearcherInsight({
  title: 'My Custom Title',
  confidence: 0.95,
  entityName: 'Dr. Jane Smith',
});
```

## Design Philosophy

### Confidence Levels

Insights include a confidence score (0-1) that visually indicates reliability:

- **High (≥0.8):** Green indicator, high trust
- **Medium (0.5-0.79):** Yellow indicator, moderate confidence
- **Low (<0.5):** Red indicator, use with caution

### Action Beams

Action beams are contextual interactions that:
1. Drive user engagement beyond passive reading
2. Connect insights to deeper SciVal functionality
3. Provide clear next steps

Common action types:
- **Explore** — View detailed entity profiles
- **Compare** — Benchmark against peers/competitors
- **Dive Deeper** — Investigate specific aspects
- **Export** — Download data/reports
- **Share** — Collaborate with colleagues

### Metrics

Metrics show quantitative evidence supporting insights:
- **Trend indicators** — Visual arrows (↗↘→) with percentage changes
- **Context strings** — Explain what the number means
- **Units** — Make values interpretable (%, citations, publications)

## Integration with SciVal

This library is designed to integrate with:

1. **SciVal Next** (Next.js + Graphene frontend)
2. **Smart Insights Backend** (LLM-generated insight data)
3. **Existing SciVal APIs** (entity profiles, metrics, benchmarking)

### Example: Full Integration

```tsx
import { InsightCard } from 'smart-insights-ui';
import { useSmartInsights } from '@/hooks/useSmartInsights';
import { useRouter } from 'next/router';

export function ResearcherInsights({ researcherId }: Props) {
  const { insights, loading } = useSmartInsights('researcher', researcherId);
  const router = useRouter();

  const handleAction = (action: ActionBeam) => {
    // Route to appropriate SciVal page
    router.push(action.action);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="insights-feed">
      {insights.map(insight => (
        <InsightCard
          key={insight.id}
          insight={insight}
          onActionClick={handleAction}
        />
      ))}
    </div>
  );
}
```

## Development

```bash
# Install dependencies
npm install

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Build library
npm run build

# Run demo dev server
npm run dev
```

## Testing

All components have comprehensive test coverage:

```bash
npm test
```

Tests use Vitest + React Testing Library and cover:
- Rendering behavior
- User interactions
- Prop variations
- Accessibility concerns

## Roadmap

**V0.2:**
- [ ] Chart/visualization components for metric trends
- [ ] Insight list/feed container component
- [ ] Filtering and sorting utilities
- [ ] Accessibility audit and improvements

**V0.3:**
- [ ] Dark mode support
- [ ] Animation/transition effects
- [ ] Mobile-responsive optimizations
- [ ] Storybook integration

## License

MIT

## Author

Built by Indica (@mindofindica) for Elsevier SciVal team.

For questions or suggestions, reach out via GitHub issues or internal Elsevier channels.
