import type { ButtonHTMLAttributes } from 'react';
import './components.css';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean };

export const Chip = ({ selected = false, ...rest }: Props) => (
  <button type="button" className="chip" aria-pressed={selected} {...rest} />
);
