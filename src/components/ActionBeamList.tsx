import React from 'react';
import type { ActionBeamListProps, ActionBeam } from '../types';
import './ActionBeamList.css';

/**
 * ActionBeamList - Displays interactive action buttons for insights
 * 
 * Action beams are contextual actions users can take based on an insight.
 * Examples: "Compare with peers", "View full profile", "Export data"
 */
export const ActionBeamList: React.FC<ActionBeamListProps> = ({
  actions,
  onActionClick,
  layout = 'horizontal',
}) => {
  const handleClick = (action: ActionBeam) => {
    if (onActionClick) {
      onActionClick(action);
    }
  };

  return (
    <div className={`action-beam-list ${layout}`}>
      {actions.map((action) => (
        <button
          key={action.id}
          className={`action-beam ${action.primary ? 'primary' : 'secondary'}`}
          onClick={() => handleClick(action)}
          title={action.description}
        >
          {action.icon && <span className="action-icon">{action.icon}</span>}
          <span className="action-label">{action.label}</span>
        </button>
      ))}
    </div>
  );
};
