import type { ButtonHTMLAttributes } from 'react';
import './components.css';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'danger';
  walk?: boolean; // 지도 위에 떠 있는 버튼(알약)
  large?: boolean; // 창·패널 안의 64 높이
  pressed?: boolean; // 견본에서 눌림 모양을 고정해 보여 줄 때
};

export const Button = ({ variant = 'primary', walk, large, pressed, ...rest }: Props) => (
  <button type="button" className={`btn btn-${variant}${walk ? ' btn-walk' : ''}${large ? ' btn-large' : ''}${pressed ? ' is-pressed' : ''}`} {...rest} />
);
