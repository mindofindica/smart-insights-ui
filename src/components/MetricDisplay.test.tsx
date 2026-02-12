import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MetricDisplay } from './MetricDisplay';
import type { MetricData } from '../types';

describe('MetricDisplay', () => {
  const mockMetrics: MetricData[] = [
    {
      label: 'Publications',
      value: 42,
      trend: 'up',
      trendValue: 15,
      context: 'Last 12 months',
    },
    {
      label: 'Citations',
      value: 1234,
      unit: 'total',
      trend: 'down',
      trendValue: -5,
    },
    {
      label: 'H-Index',
      value: 28,
      trend: 'stable',
    },
  ];

  it('renders all metrics', () => {
    render(<MetricDisplay metrics={mockMetrics} />);

    expect(screen.getByText('Publications')).toBeInTheDocument();
    expect(screen.getByText('Citations')).toBeInTheDocument();
    expect(screen.getByText('H-Index')).toBeInTheDocument();
  });

  it('formats metric values correctly', () => {
    render(<MetricDisplay metrics={mockMetrics} />);

    expect(screen.getByText('42')).toBeInTheDocument();
    expect(screen.getByText('1,234 total')).toBeInTheDocument();
    expect(screen.getByText('28')).toBeInTheDocument();
  });

  it('displays trend indicators when showTrends is true', () => {
    render(<MetricDisplay metrics={mockMetrics} showTrends={true} />);

    expect(screen.getByText('↗')).toBeInTheDocument(); // up
    expect(screen.getByText('↘')).toBeInTheDocument(); // down
    expect(screen.getByText('→')).toBeInTheDocument(); // stable
  });

  it('hides trend indicators when showTrends is false', () => {
    render(<MetricDisplay metrics={mockMetrics} showTrends={false} />);

    expect(screen.queryByText('↗')).not.toBeInTheDocument();
    expect(screen.queryByText('↘')).not.toBeInTheDocument();
  });

  it('displays trend values when provided', () => {
    render(<MetricDisplay metrics={mockMetrics} showTrends={true} />);

    expect(screen.getByText('+15%')).toBeInTheDocument();
    expect(screen.getByText('-5%')).toBeInTheDocument();
  });

  it('applies grid layout by default', () => {
    const { container } = render(<MetricDisplay metrics={mockMetrics} />);

    const display = container.querySelector('.metric-display');
    expect(display).toHaveClass('grid');
  });

  it('applies list layout when specified', () => {
    const { container } = render(<MetricDisplay metrics={mockMetrics} layout="list" />);

    const display = container.querySelector('.metric-display');
    expect(display).toHaveClass('list');
  });

  it('displays context when provided', () => {
    render(<MetricDisplay metrics={mockMetrics} />);

    expect(screen.getByText('Last 12 months')).toBeInTheDocument();
  });

  it('applies correct trend CSS classes', () => {
    const { container } = render(<MetricDisplay metrics={mockMetrics} />);

    const items = container.querySelectorAll('.metric-item');
    expect(items[0]).toHaveClass('trend-up');
    expect(items[1]).toHaveClass('trend-down');
    expect(items[2]).toHaveClass('trend-stable');
  });
});
