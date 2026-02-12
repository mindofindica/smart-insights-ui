import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ActionBeamList } from './ActionBeamList';
import type { ActionBeam } from '../types';

describe('ActionBeamList', () => {
  const mockActions: ActionBeam[] = [
    {
      id: 'action-1',
      type: 'explore',
      label: 'Explore Data',
      description: 'View detailed data',
      action: '/explore',
      primary: true,
    },
    {
      id: 'action-2',
      type: 'compare',
      label: 'Compare',
      description: 'Compare with others',
      action: '/compare',
      primary: false,
    },
  ];

  it('renders all action buttons', () => {
    render(<ActionBeamList actions={mockActions} />);

    expect(screen.getByText('Explore Data')).toBeInTheDocument();
    expect(screen.getByText('Compare')).toBeInTheDocument();
  });

  it('applies primary class to primary actions', () => {
    const { container } = render(<ActionBeamList actions={mockActions} />);

    const buttons = container.querySelectorAll('.action-beam');
    expect(buttons[0]).toHaveClass('primary');
    expect(buttons[1]).toHaveClass('secondary');
  });

  it('calls onActionClick when button is clicked', () => {
    const handleClick = vi.fn();
    render(<ActionBeamList actions={mockActions} onActionClick={handleClick} />);

    fireEvent.click(screen.getByText('Explore Data'));

    expect(handleClick).toHaveBeenCalledWith(mockActions[0]);
  });

  it('applies horizontal layout by default', () => {
    const { container } = render(<ActionBeamList actions={mockActions} />);

    const list = container.querySelector('.action-beam-list');
    expect(list).toHaveClass('horizontal');
  });

  it('applies vertical layout when specified', () => {
    const { container } = render(<ActionBeamList actions={mockActions} layout="vertical" />);

    const list = container.querySelector('.action-beam-list');
    expect(list).toHaveClass('vertical');
  });

  it('renders icon when provided', () => {
    const actionsWithIcon: ActionBeam[] = [
      {
        id: 'action-1',
        type: 'explore',
        label: 'Test',
        action: '/test',
        icon: '🔍',
      },
    ];

    render(<ActionBeamList actions={actionsWithIcon} />);

    expect(screen.getByText('🔍')).toBeInTheDocument();
  });
});
