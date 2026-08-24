import React from 'react';

export type BadgeVariant = 'default' | 'alt';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Visual style of the badge. 'default' is ink-filled with lime text; 'alt' inverts that. */
  variant?: BadgeVariant;
}

/**
 * Small mono-type status pill, e.g. "NUEVO" or "EN VIVO" labels.
 */
export function Badge({ variant = 'default', className, children, ...rest }: BadgeProps) {
  const classes = ['qn-badge', variant === 'alt' ? 'qn-badge--alt' : '', className]
    .filter(Boolean)
    .join(' ');
  return (
    <span className={classes} {...rest}>
      {children}
    </span>
  );
}
