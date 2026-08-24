import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style of the button. Defaults to 'primary'. */
  variant?: ButtonVariant;
}

/**
 * Quiin sticker-style button: thick ink outline, stacked hard shadow, Bungee display type.
 * Use `variant="primary"` for the main action, `secondary` for a white-filled alternate,
 * and `ghost` for a borderless text-only action.
 */
export function Button({ variant = 'primary', className, children, ...rest }: ButtonProps) {
  const classes = ['qn-btn', variant !== 'primary' ? `qn-btn--${variant}` : '', className]
    .filter(Boolean)
    .join(' ');
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
