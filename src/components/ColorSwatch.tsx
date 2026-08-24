import React from 'react';

export interface ColorSwatchProps {
  /** Token name shown in bold, e.g. "Lima Primario". */
  name: string;
  /** Short description of where the color is used, e.g. "Relleno de marca, fondos hero". */
  role: string;
  /** Hex code(s) shown as a mono chip, e.g. "#C4E04A" or "#C4E04A → #9DBB2F". */
  hex: string;
  /** Any valid CSS `background` value for the swatch fill (solid color or gradient). */
  fill: string;
  className?: string;
}

/**
 * Color token card: a fill swatch plus name, usage role, and hex value.
 * Used in the palette section of the design system reference.
 */
export function ColorSwatch({ name, role, hex, fill, className }: ColorSwatchProps) {
  const classes = ['qn-swatch', className].filter(Boolean).join(' ');
  return (
    <div className={classes}>
      <div className="qn-swatch__fill" style={{ background: fill }} />
      <div className="qn-swatch__info">
        <div className="qn-swatch__name">{name}</div>
        <div className="qn-swatch__role">{role}</div>
        <span className="qn-swatch__hex">{hex}</span>
      </div>
    </div>
  );
}
