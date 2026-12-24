import type { InputHTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import './components.css';

export const NewBadge = () => <span className="badge-new">N</span>;

export const Tag = ({ tone = 'brand', children }: { tone?: 'brand' | 'neutral'; children: ReactNode }) => (
  <span className={`tag tag-${tone}`}>{children}</span>
);

export const WeatherChip = ({ children }: { children: ReactNode }) => (
  <span className="weather"><Icon name="sun" size={20} />{children}</span>
);

export const Switch = ({ on, label, onClick }: { on: boolean; label: string; onClick?: () => void }) => (
  <button type="button" role="switch" aria-checked={on} aria-label={label} className="switch" onClick={onClick} />
);

export const Input = ({ invalid, ...rest }: InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }) => (
  <input className="input" aria-invalid={invalid} {...rest} />
);

export const MapButton = ({ icon = 'locate', walk, on, label }: { icon?: IconName; walk?: boolean; on?: boolean; label: string }) => (
  <button type="button" aria-label={label} aria-pressed={on} className={`map-btn${walk ? ' map-btn-walk' : ''}`}>
    <Icon name={icon} size={walk ? 28 : 24} />
  </button>
);

export const places = {
  cafe: 'coffee', food: 'utensils', museum: 'landmark', shop: 'bag',
} as const;
export type PlaceKind = keyof typeof places;

const markerSize = { small: [24, 14], large: [32, 18], selected: [44, 24] } as const;

export const Marker = ({ kind, size = 'large' }: { kind: PlaceKind; size?: keyof typeof markerSize }) => {
  const [box, glyph] = markerSize[size];
  return (
    <span className="marker" style={{ width: box, height: box, background: `var(--color-marker-${kind})` }}>
      <Icon name={places[kind]} size={glyph} />
    </span>
  );
};

export const Pin = ({ kind }: { kind: 'photo' | 'memo' }) => (
  <span className="pin"><Icon name={kind === 'photo' ? 'camera' : 'file'} size={16} /></span>
);

export const LocationMarker = () => (
  <span className="location"><span><Icon name="footprints" size={18} /></span></span>
);

export const PlaceIcon = ({ kind }: { kind: PlaceKind | 'brand' | 'warning' }) => (
  <span className={`place-icon place-${kind}`}>
    <Icon name={kind === 'brand' ? 'pin' : kind === 'warning' ? 'alert' : places[kind]} />
  </span>
);
