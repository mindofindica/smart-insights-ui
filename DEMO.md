# Demo Guide: Smart Insights UI

Quick demo script for Thursday's brainstorm (2026-02-13) with George + Chris.

## Context

This component library was built overnight to provide concrete UI patterns for the Smart Insights roadmap discussion. It demonstrates:

1. How insights could look across different entity types
2. Reusable component architecture for the frontend modernization
3. Type-safe integration between frontend and backend
4. Mock data patterns for parallel development

## 5-Minute Demo Flow

### 1. Show the Problem Space (30 seconds)

**Say:**
> "Smart Insights needs to work across all entity types—researchers, institutions, countries, publications. Each one needs similar UI patterns but entity-specific data. Rather than build these one-off, I prototyped a component library we can reuse."

### 2. Show a Researcher Insight (60 seconds)

**Run:**
```bash
cd /root/.openclaw/workspace/smart-insights-ui
npm install
npm run dev
```

Open browser to `http://localhost:5173`

**Point out:**
- **Insight title** — Clear, actionable headline
- **Confidence indicator** — Transparency about AI-generated content (85%)
- **Metrics with trends** — Quantitative evidence (publications ↗ 200%, citations ↗ 45%)
- **Action beams** — Next steps users can take (View Publications, Compare, Network)
- **Entity metadata** — Researcher name, affiliation

**Say:**
> "This is what a researcher insight could look like. The confidence score builds trust. Metrics show the evidence. Action beams connect to deeper SciVal functionality."

### 3. Show Different Entity Types (60 seconds)

**Run mock data demo:**
```bash
npm test -- src/mock/generators.test.ts
```

Or manually in browser console:
```javascript
import { generateInstitutionInsight, generateCountryInsight } from 'smart-insights-ui';

// Institution insight
const inst = generateInstitutionInsight();
console.log(inst);

// Country insight
const country = generateCountryInsight('Singapore');
console.log(country);
```

**Point out:**
- Same component structure works for all entities
- Metrics adapt to entity type (institution: publication output, industry collabs; country: R&D investment, international collaboration)
- Action beams are contextual (institution: benchmark, country: top institutions)

**Say:**
> "Same components, different data. Whether it's MIT leading in quantum computing or Singapore growing biotech investment, the UI pattern is consistent."

### 4. Show the Type System (45 seconds)

Open `src/types/index.ts` in editor.

**Point out:**
```typescript
interface Insight {
  id: string;
  type: InsightType;          // trend, impact, emerging, etc.
  entityType: EntityType;     // researcher, institution, country, etc.
  entityName: string;
  title: string;
  summary: string;
  confidence: number;         // 0-1, from LLM
  metrics?: MetricData[];
  actionBeams?: ActionBeam[];
}
```

**Say:**
> "These TypeScript types define the contract between backend and frontend. The LLM generates insights matching this structure. Our components render them. This lets us work in parallel—you build the insight generation, I build the UI, and they snap together."

### 5. Show Integration Pattern (45 seconds)

Open `README.md` and scroll to "Example: Full Integration" section.

**Point out:**
```tsx
export function ResearcherInsights({ researcherId }: Props) {
  const { insights, loading } = useSmartInsights('researcher', researcherId);
  
  return insights.map(insight => (
    <InsightCard 
      insight={insight}
      onActionClick={action => router.push(action.action)}
    />
  ));
}
```

**Say:**
> "Integration is straightforward. Fetch insights from API, map over them, render InsightCard. Action beams route to existing SciVal pages. It's plug-and-play with SciVal Next."

### 6. Wrap with Roadmap Tie-In (60 seconds)

**Say:**
> "This supports the roadmap in a few ways:
>
> 1. **H1 Goal — Smart Insights on all entity types:** Same components, just different data. Adding country insights doesn't mean rebuilding the UI.
>
> 2. **Frontend modernization:** These are modern React components that fit into SciVal Next. They're tested, typed, documented.
>
> 3. **Rankings integration:** When you bring metrics from Rankings, we just add them to the `metrics` array. The UI already handles trends, context, and visualization.
>
> 4. **Parallel development:** Mock generators mean I can build UI while you're building the LLM pipeline. We meet in the middle with the TypeScript interface.
>
> Questions I have for this discussion:
> - What's the priority order for entity types? (Researcher first, then institution?)
> - How do we want to prioritize insight types? (Trend, impact, collaboration?)
> - Should action beams route within SciVal, or can they trigger modals/overlays?
> - What's the LLM output format? Can we align it with these types now?"

## Alternative: Shorter Demo (2 minutes)

If time is tight:

1. **Show one insight card** (researcher example) — 45 sec
2. **Show the type definition** — 30 sec
3. **Explain the value** — 45 sec
   - Reusable across entity types
   - Type-safe integration
   - Supports parallel development

## Files to Have Open

1. **Browser:** `http://localhost:5173` (dev server running)
2. **Editor:** `src/types/index.ts` (type definitions)
3. **Editor:** `README.md` (integration example)
4. **Optional:** `ARCHITECTURE.md` (if deep dive requested)

## Questions to Anticipate

**Q: "How does this connect to the backend?"**
A: The backend returns JSON matching the `Insight` interface. Frontend renders it. We can define the API contract now.

**Q: "What about the LLM prompts? How do we ensure consistent output?"**
A: We can provide the TypeScript types to the LLM as JSON schema. That way it knows exactly what structure to generate.

**Q: "Can we customize the look for different contexts?"**
A: Yes—compact mode, hiding metrics/actions, different layouts. The components are flexible.

**Q: "What about mobile?"**
A: Components are responsive. The metric grid collapses to list view, action beams stack vertically.

**Q: "How do we test this with real data?"**
A: I can wire up the SciVal LLM Bridge I built last night (separate prototype). We can generate real insights for any researcher ID.

**Q: "What's the performance impact?"**
A: ~20KB library, stateless components, no runtime dependencies. Negligible.

## Low-Pressure Positioning

**Say:**
> "This is exploratory. I built it overnight to give us something concrete to discuss. If the approach works, great. If we need to change directions, that's fine too. The main value is having a shared vocabulary for what Smart Insights looks like."

## Post-Demo: Share Resources

If there's interest, share:
- GitHub repo: https://github.com/mindofindica/smart-insights-ui
- README for integration examples
- ARCHITECTURE doc for design rationale

Offer to:
- Add entity-specific components (InstitutionInsightCard with ranking badges, etc.)
- Create a live demo with SciVal staging data
- Write up a tech proposal for integrating into SciVal Next

## Timing Notes

- This isn't THE solution, it's A solution
- Purpose: spark conversation about UI patterns
- If George/Chris have different ideas, capture them
- The real value is aligning on data structures (types) so backend and frontend don't diverge

## What Success Looks Like

**Minimal success:**
- Team agrees on insight data structure (types)
- Clear priority on next entity type(s) to support

**Good success:**
- Team wants to use these components (or adapt them)
- Clear action items for integration

**Great success:**
- This becomes the foundation for Smart Insights UI
- Sparks additional ideas (conversational interface, insight feeds, notifications)

---

**Bottom line:** You built this to move the conversation from abstract ("we need insights") to concrete ("here's what they could look like"). Even if every pixel changes, the exercise was valuable.
