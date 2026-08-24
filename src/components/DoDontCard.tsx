import React from 'react';

export type DoDontKind = 'do' | 'dont';

export interface DoDontCardProps {
  /** Whether this is a "correct usage" (do) or "incorrect usage" (dont) card. */
  kind: DoDontKind;
  /** Guidance text explaining the do/don't rule. */
  children: React.ReactNode;
  className?: string;
}

/**
 * Paired usage-guidance card ("Uso correcto" section): a checkmark card for
 * correct usage, an X card for incorrect usage.
 */
export function DoDontCard({ kind, children, className }: DoDontCardProps) {
  const classes = ['qn-dd-card', `qn-dd-card--${kind}`, className].filter(Boolean).join(' ');
  return (
    <div className={classes}>
      <p className="qn-dd-card__head">{kind === 'do' ? '✓ Sí' : "✕ No"}</p>
      <p>{children}</p>
    </div>
  );
}
