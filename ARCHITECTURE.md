# Architecture & Design Decisions

This document explains the design philosophy, technical choices, and tradeoffs behind Smart Insights UI.

## Design Philosophy

### 1. Component-First Architecture

Smart Insights UI is built as a **library of composable components** rather than a complete application. This provides maximum flexibility for integration into different SciVal surfaces:

- Researcher profiles
- Institution dashboards
- Compare/benchmark views
- Search results
- Home feeds

Each component is self-contained and can be used independently or combined.

### 2. Type-Driven Development

TypeScript types are the foundation:

```typescript
interface Insight {
  id: string;
  type: InsightType;
  entityType: EntityType;
  // ... complete type definition
}
```

**Why:**
- Types enforce consistency across frontend and backend
- IDE autocomplete reduces bugs
- Refactoring is safer and faster
- Documentation lives in code

### 3. Progressive Enhancement

Components support multiple levels of detail:

```tsx
// Minimal
<InsightCard insight={insight} />

// With interactions
<InsightCard insight={insight} onActionClick={handleAction} />

// Compact mode
<InsightCard insight={insight} compact showActions={false} />
```

**Why:**
- Same components work in different contexts (full-page, sidebar, modal)
- Performance: render only what's needed
- Flexibility: teams can customize without forking

### 4. Mock-First Development

Mock data generators mirror production structure:

```typescript
const mockInsight = generateResearcherInsight();
// Structurally identical to real API response
```

**Why:**
- Frontend and backend teams can work in parallel
- Demos/prototypes don't require infrastructure
- Tests are fast and deterministic
- Easy to generate edge cases

## Component Architecture

### InsightCard

**Responsibility:** Display a single insight with metrics and actions.

**Design Choices:**

1. **CSS-in-file, not CSS-in-JS**
   - Simpler builds, easier theming, better performance
   - Can be overridden by consuming application
   - No runtime cost

2. **Confidence as visual indicator**
   - Color-coded borders/badges (green/yellow/red)
   - Always visible but unobtrusive
   - Builds user trust in AI-generated content

3. **Modular sections**
   - Header (metadata + title)
   - Body (summary + metrics)
   - Footer (action beams)
   - Each can be hidden independently

### ActionBeamList

**Responsibility:** Surface contextual actions users can take.

**Design Choices:**

1. **Primary vs. secondary actions**
   - Visual hierarchy guides users to most valuable actions
   - Primary: filled button, secondary: outlined

2. **Icon support**
   - Quick visual recognition
   - Accessible (icons supplement text, not replace)

3. **Flexible layout**
   - Horizontal: default, works in cards
   - Vertical: better for narrow sidebars

### MetricDisplay

**Responsibility:** Show quantitative evidence with trends.

**Design Choices:**

1. **Trend indicators**
   - Arrows (↗↘→) are universally understood
   - Color-coded (green/red/gray)
   - Optional percentage values

2. **Context strings**
   - Explain what metrics mean ("vs. previous year", "Top 6% globally")
   - Transform raw numbers into insights

3. **Grid vs. list layouts**
   - Grid: better for 3-6 metrics (visual scanning)
   - List: better for 1-2 metrics or narrow spaces

## Data Model

### Insight Structure

```typescript
interface Insight {
  // Identity
  id: string;                    // Unique identifier
  type: InsightType;             // Category (trend, impact, etc.)
  entityType: EntityType;        // What it's about (researcher, institution)
  entityId: string;              // Link to entity
  entityName: string;            // Display name
  
  // Content
  title: string;                 // Headline (2-10 words)
  summary: string;               // Explanation (1-3 sentences)
  confidence: number;            // 0-1, LLM confidence score
  generatedAt: Date;             // When created
  
  // Supporting data
  metrics?: MetricData[];        // Quantitative evidence
  actionBeams?: ActionBeam[];    // Next steps
  sources?: string[];            // Data sources (optional)
}
```

**Rationale:**

- **Flat structure** — Easy to serialize, query, cache
- **Required fields** — Enough to render minimal insight card
- **Optional enrichments** — Teams can add metrics/actions progressively
- **Confidence score** — Critical for AI-generated content (transparency!)

### Entity-Specific Extensions

```typescript
interface ResearcherInsight extends Insight {
  entityType: 'researcher';
  researcherId: string;
  h_index?: number;
  citationCount?: number;
  // ... researcher-specific fields
}
```

**Why extensions:**
- Type safety: TypeScript knows which fields exist
- Backward compatible: base Insight interface still works
- Enables specialized components (ResearcherInsightCard) later

### Action Beams

```typescript
interface ActionBeam {
  id: string;
  type: ActionBeamType;
  label: string;
  action: string;              // URL or action ID
  description?: string;        // Tooltip/aria-label
  icon?: string;               // Emoji or icon name
  primary?: boolean;           // Visual hierarchy
}
```

**Action types:**
- `explore` — Navigate to entity detail page
- `compare` — Open comparison tool
- `dive-deeper` — Show related data/insights
- `export` — Download/save data
- `share` — Collaboration features
- `related` — Discover similar entities

**Design decision:** Actions are _data_, not callbacks. This allows:
- Server-side rendering
- Caching
- A/B testing (different action sets)
- Analytics (track which actions users take)

## Integration Patterns

### Pattern 1: Standalone Feed

```tsx
function InsightsFeed({ entityType, entityId }: Props) {
  const insights = useInsights(entityType, entityId);
  
  return (
    <div className="insights-feed">
      {insights.map(insight => (
        <InsightCard key={insight.id} insight={insight} />
      ))}
    </div>
  );
}
```

Use when: Dedicated insights tab/section.

### Pattern 2: Sidebar Widget

```tsx
function InsightsSidebar({ entityId }: Props) {
  const topInsights = useInsights('researcher', entityId, { limit: 3 });
  
  return (
    <aside className="sidebar">
      <h3>Key Insights</h3>
      {topInsights.map(insight => (
        <InsightCard 
          key={insight.id} 
          insight={insight} 
          compact 
          showActions={false}
        />
      ))}
    </aside>
  );
}
```

Use when: Supplementing existing pages.

### Pattern 3: Inline Highlights

```tsx
function ResearcherProfile({ researcher }: Props) {
  const trendInsight = useInsights('researcher', researcher.id, {
    types: ['trend'],
    limit: 1
  })[0];
  
  return (
    <div>
      <h1>{researcher.name}</h1>
      {trendInsight && (
        <InsightCard insight={trendInsight} showMetrics={false} />
      )}
      <ProfileMetrics researcher={researcher} />
    </div>
  );
}
```

Use when: Highlighting specific insight types contextually.

## State Management

**Library is stateless.** It only renders data.

State management is the responsibility of the consuming application:

```tsx
// Example with React Query
function useSmartInsights(entityType: string, entityId: string) {
  return useQuery({
    queryKey: ['insights', entityType, entityId],
    queryFn: () => fetchInsights(entityType, entityId),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
```

**Why stateless:**
- Works with any state management solution (Redux, Zustand, React Query)
- Easier to test
- Simpler API
- Lower bundle size

## Performance Considerations

### Bundle Size

Current library (uncompressed):
- Components: ~12KB
- Types: 0KB (compile-time only)
- Mock generators: ~8KB
- Total: ~20KB

**Optimization:**
- No runtime dependencies (React is peer dep)
- CSS is separate (can be tree-shaken)
- Mock generators can be excluded in production builds

### Rendering Performance

- **No expensive operations in render** — All logic is in event handlers
- **CSS classes, not inline styles** — Better for browser optimization
- **Minimal re-renders** — Components are pure, only re-render when props change

### Future Optimizations

- Virtual scrolling for long insight lists (React Window)
- Code splitting per entity type (load ResearcherInsightCard only when needed)
- Memoization for expensive metric calculations

## Testing Strategy

### Unit Tests

Every component has tests covering:
- Rendering with required props
- Rendering with optional props
- User interactions (clicks)
- Edge cases (empty arrays, missing data)
- CSS class application

### Integration Tests

Mock the full data flow:
1. Generate mock insight
2. Render InsightCard
3. Verify metrics display
4. Click action beam
5. Assert handler called

### Visual Regression Tests (Future)

Storybook + Chromatic for visual diffs on PRs.

## Accessibility

Current considerations:
- Semantic HTML (buttons, not divs)
- ARIA labels on action buttons
- Color is not the only indicator (confidence uses text + color)
- Keyboard navigation works

**Future work:**
- Screen reader testing
- Focus management
- WCAG 2.1 AA compliance audit

## Extensibility

### Adding New Entity Types

1. Add type to `EntityType` union
2. (Optional) Create entity-specific interface extending `Insight`
3. Create mock generator function
4. Components automatically support it

### Adding New Insight Types

1. Add type to `InsightType` union
2. No component changes needed
3. Styling can be customized per type via CSS

### Custom Components

Consuming apps can build specialized components:

```tsx
function CollaborationInsightCard({ insight }: Props) {
  if (insight.type !== 'collaboration') return null;
  
  return (
    <div className="collab-insight">
      <InsightCard insight={insight} />
      <CollaborationNetworkGraph data={insight.metrics} />
    </div>
  );
}
```

## Deployment

Library is published to npm as `smart-insights-ui`.

Install in SciVal Next:
```bash
npm install smart-insights-ui
```

Import components:
```tsx
import { InsightCard } from 'smart-insights-ui';
import 'smart-insights-ui/dist/style.css'; // If using default styles
```

## Future Architecture Considerations

### Server Components (React 18+)

```tsx
// Can fetch data directly in component
async function InsightsFeed({ entityId }) {
  const insights = await getInsights(entityId);
  return insights.map(i => <InsightCard insight={i} />);
}
```

Benefits:
- Reduced JavaScript bundle size
- Faster initial render
- Better SEO (if needed)

### LLM Integration Patterns

If insights are generated on-demand (not pre-computed):

```tsx
function StreamingInsight({ entityId }: Props) {
  const [insight, setInsight] = useState<Partial<Insight>>({});
  
  useEffect(() => {
    streamInsight(entityId, (chunk) => {
      setInsight(prev => ({ ...prev, ...chunk }));
    });
  }, [entityId]);
  
  return <InsightCard insight={insight as Insight} />;
}
```

Shows progressive loading as LLM generates response.

## Comparison with Alternatives

### Why not use a charting library directly?

- **Too generic:** Libraries like Recharts/Victory are for any data visualization
- **Smart Insights needs domain-specific UI:** Confidence indicators, action beams, entity metadata
- **Consistency:** Custom components ensure uniform UX across all SciVal surfaces

### Why build components vs. using a design system?

- **We are building the design system** for Smart Insights
- **SciVal has Graphene** (base components), but Smart Insights needs higher-level patterns
- **These components wrap/extend Graphene** (or can be styled to match)

### Why TypeScript?

- **Type safety prevents bugs** in a rapidly evolving feature
- **Better DX** for teams consuming the library
- **Self-documenting** — types explain data structures

## Summary

Smart Insights UI is:
- **A component library,** not a full application
- **Type-driven** for safety and velocity
- **Mock-first** for parallel development
- **Stateless** for flexibility
- **Extensible** for future entity/insight types

The architecture prioritizes:
1. **Developer experience** — Easy to integrate and use
2. **Flexibility** — Works in many contexts
3. **Performance** — Small bundle, fast renders
4. **Maintainability** — Clear contracts, testable components

This foundation supports the Smart Insights roadmap from V0 (researcher insights) through V1+ (all entity types, conversational interface, integrations).
