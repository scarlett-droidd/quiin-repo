import React from 'react';

export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {}

/**
 * Tag-style chip with a thick ink border and a small offset drop shadow.
 * Used for keyword lists like "Ilustración", "Branding", "Motion".
 */
export function Chip({ className, children, ...rest }: ChipProps) {
  const classes = ['qn-chip', className].filter(Boolean).join(' ');
  return (
    <span className={classes} {...rest}>
      {children}
    </span>
  );
}
