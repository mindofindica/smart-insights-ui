import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { InsightCard } from './InsightCard';
import { generateResearcherInsight } from '../mock/generators';

describe('InsightCard', () => {
  it('renders insight title and summary', () => {
    const insight = generateResearcherInsight({
      title: 'Test Insight Title',
      summary: 'Test insight summary text',
    });

    render(<InsightCard insight={insight} />);

    expect(screen.getByText('Test Insight Title')).toBeInTheDocument();
    expect(screen.getByText('Test insight summary text')).toBeInTheDocument();
  });

  it('displays entity name', () => {
    const insight = generateResearcherInsight({
      entityName: 'Dr. Jane Smith',
    });

    render(<InsightCard insight={insight} />);

    expect(screen.getByText('Dr. Jane Smith')).toBeInTheDocument();
  });

  it('shows insight type and entity type badges', () => {
    const insight = generateResearcherInsight({
      type: 'trend',
      entityType: 'researcher',
    });

    render(<InsightCard insight={insight} />);

    expect(screen.getByText('trend')).toBeInTheDocument();
    expect(screen.getByText('researcher')).toBeInTheDocument();
  });

  it('displays confidence score when less than 100%', () => {
    const insight = generateResearcherInsight({
      confidence: 0.85,
    });

    render(<InsightCard insight={insight} />);

    expect(screen.getByText('85%')).toBeInTheDocument();
  });

  it('renders metrics when showMetrics is true', () => {
    const insight = generateResearcherInsight();

    render(<InsightCard insight={insight} showMetrics={true} />);

    // Check that the specific metric label is visible
    expect(screen.getByText('Publications (18mo)')).toBeInTheDocument();
  });

  it('hides metrics when showMetrics is false', () => {
    const insight = generateResearcherInsight();

    render(<InsightCard insight={insight} showMetrics={false} />);

    // Check that the specific metric label is not rendered
    expect(screen.queryByText('Publications (18mo)')).not.toBeInTheDocument();
    expect(screen.queryByText('Citation Impact')).not.toBeInTheDocument();
  });

  it('renders action beams when showActions is true', () => {
    const insight = generateResearcherInsight();

    render(<InsightCard insight={insight} showActions={true} />);

    expect(screen.getByText('View Publications')).toBeInTheDocument();
  });

  it('hides action beams when showActions is false', () => {
    const insight = generateResearcherInsight();

    render(<InsightCard insight={insight} showActions={false} />);

    expect(screen.queryByText('View Publications')).not.toBeInTheDocument();
  });

  it('applies compact class when compact prop is true', () => {
    const insight = generateResearcherInsight();

    const { container } = render(<InsightCard insight={insight} compact={true} />);

    const card = container.querySelector('.insight-card');
    expect(card).toHaveClass('compact');
  });

  it('applies confidence class based on score', () => {
    const highConfidence = generateResearcherInsight({ confidence: 0.9 });
    const { container: highContainer } = render(<InsightCard insight={highConfidence} />);
    expect(highContainer.querySelector('.insight-card')).toHaveClass('high');

    const mediumConfidence = generateResearcherInsight({ confidence: 0.6 });
    const { container: mediumContainer } = render(<InsightCard insight={mediumConfidence} />);
    expect(mediumContainer.querySelector('.insight-card')).toHaveClass('medium');

    const lowConfidence = generateResearcherInsight({ confidence: 0.3 });
    const { container: lowContainer } = render(<InsightCard insight={lowConfidence} />);
    expect(lowContainer.querySelector('.insight-card')).toHaveClass('low');
  });
});
