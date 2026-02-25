import React from 'react';

const GlassCard = ({ 
  children, 
  className = '', 
  onClick,
  hoverable = false,
  padding = 'normal'
}) => {
  const paddingClasses = {
    none: '',
    small: 'p-3',
    normal: 'p-5',
    large: 'p-8',
  };

  return (
    <div
      onClick={onClick}
      className={`
        glass-card
        ${paddingClasses[padding]}
        ${hoverable ? 'cursor-pointer transition-all duration-300 hover:scale-[1.02]' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default GlassCard;
