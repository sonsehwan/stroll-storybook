import type { ButtonHTMLAttributes } from 'react';
import './components.css';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'danger';
  walk?: boolean;
  pressed?: boolean; // 견본에서 눌림 모양을 고정해 보여 줄 때
};

export const Button = ({ variant = 'primary', walk, pressed, ...rest }: Props) => (
  <button type="button" className={`btn btn-${variant}${walk ? ' btn-walk' : ''}${pressed ? ' is-pressed' : ''}`} {...rest} />
);
