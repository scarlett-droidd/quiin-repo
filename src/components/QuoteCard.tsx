import React from 'react';

export interface QuoteCardProps {
  /** The quoted text, without surrounding quotation marks. */
  children: React.ReactNode;
  className?: string;
}

/**
 * Ink-filled pull-quote card with a large lime quotation mark.
 */
export function QuoteCard({ children, className }: QuoteCardProps) {
  const classes = ['qn-quote', className].filter(Boolean).join(' ');
  return (
    <div className={classes}>
      <span className="qn-quote__mark">&ldquo;</span>
      <p className="qn-quote__text">{children}</p>
    </div>
  );
}
