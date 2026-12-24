import type { ReactNode } from 'react';
import { Button } from './Button';
import { Icon, type IconName } from './Icon';
import { Marker } from './Primitives';
import './components.css';

export const TopBar = ({ title, back = true }: { title: string; back?: boolean }) => (
  <header className="top-bar">
    <span className="top-bar-back">{back && <Icon name="arrow-left" />}</span>
    <h2>{title}</h2>
  </header>
);

const tabs: [string, IconName][] = [['홈', 'map'], ['커뮤니티', 'users'], ['내 산책', 'footprints'], ['마이', 'user']];

export const TabBar = ({ active, onChange }: { active: string; onChange?: (t: string) => void }) => (
  <nav className="tab-bar">
    {tabs.map(([label, icon]) => (
      <button type="button" key={label} aria-current={active === label ? 'page' : undefined} onClick={() => onChange?.(label)}>
        <Icon name={icon} />{label}
      </button>
    ))}
  </nav>
);

export const Banner = ({ tone, children }: { tone: 'warning' | 'info'; children: ReactNode }) => (
  <div className={`banner banner-${tone}`} role={tone === 'warning' ? 'alert' : 'status'}>
    <Icon name={tone === 'warning' ? 'clock-alert' : 'info'} size={20} />{children}
  </div>
);

export const Toast = ({ children }: { children: ReactNode }) => <div className="toast" role="status">{children}</div>;

export const Dialog = ({ title, body, confirm, danger }: { title: string; body: string; confirm: string; danger?: boolean }) => (
  <div className="dialog" role="dialog" aria-label={title}>
    <h3>{title}</h3>
    <p>{body}</p>
    <div>
      <Button large variant="secondary">취소</Button>
      <Button large variant={danger ? 'danger' : 'primary'}>{confirm}</Button>
    </div>
  </div>
);

export const Sheet = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="sheet">
    <div className="sheet-handle" />
    <div className="sheet-body"><h3>{title}</h3>{children}</div>
  </div>
);

export const MapThumb = ({ walked, large }: { walked?: boolean; large?: boolean }) => (
  <svg className={large ? 'media' : 'thumb'} viewBox="0 0 64 48" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="64" height="48" fill="#eef0ea" />
    <rect x="4" y="3" width="22" height="24" rx="4" fill="#d5ead6" />
    <rect y="36" width="64" height="5" fill="#cfe2f5" />
    <path d="M34 0v48M0 31h64" stroke="#fff" strokeWidth="2" />
    <path d="M14 30 22 14h20l8 10-10 10H20Z" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
    <path d="M14 30 22 14h20l8 10-10 10H20Z" fill="none" stroke={`var(--color-map-${walked ? 'walked' : 'course'})`} strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const ListRow = ({ lead, title, meta }: { lead: ReactNode; title: string; meta: string }) => (
  <button type="button" className="list-row">
    {lead}
    <span><span>{title}</span><small>{meta}</small></span>
    <Icon name="chevron-right" />
  </button>
);

export const CourseCard = ({ name, newRate, meta, selected, warn }: { name: string; newRate: string; meta: string; selected?: boolean; warn?: boolean }) => (
  <button type="button" className="course-card" aria-pressed={!!selected}>
    <span className="course-head"><strong>{name}</strong><em className={warn ? 'warn' : undefined}>{newRate}</em></span>
    <span>{meta}</span>
    <span className="dots">
      {['cafe', 'shop', 'shop', 'museum'].map((k, i) => <i key={i} style={{ background: `var(--color-marker-${k})` }} />)}
    </span>
  </button>
);

export const Stat = ({ value, unit, label, small }: { value: string; unit: string; label: string; small?: boolean }) => (
  <div className={`stat${small ? ' stat-small' : ''}`}>
    <span><strong>{value}</strong><b>{unit}</b></span>
    <span>{label}</span>
  </div>
);

export const TotalsCard = () => (
  <button type="button" className="totals">
    <Stat small value="12" unit="번" label="총 산책" />
    <Stat small value="18.4" unit="km" label="총 거리" />
    <Stat small value="4.2" unit="시간" label="총 시간" />
    <Icon name="chevron-right" size={20} />
  </button>
);

export type DayLevel = 'none' | 'low' | 'mid' | 'high' | 'future';

export const CalendarDay = ({ day, level, selected }: { day: number; level: DayLevel; selected?: boolean }) => (
  <button type="button" className={`day day-${level}`} aria-pressed={!!selected} disabled={level === 'future'}>
    {day}{level === 'high' && <Icon name="footprints" size={14} />}
  </button>
);

export const PhotoThumb = () => <span className="photo"><Icon name="image" /></span>;
export const PhotoAdd = ({ count }: { count: number }) => (
  <button type="button" className="photo photo-add" aria-label="사진 추가"><Icon name="camera" />{count}/5</button>
);

export const PostCard = ({ photo }: { photo?: boolean }) => (
  <article className="post">
    <header><i /><strong>산책하는 고양이</strong><small>12월 3일</small><Icon name="more-vertical" /></header>
    {photo ? (
      <div className="post-media post-photo"><Icon name="image" size={48} /></div>
    ) : (
      <div className="post-media">
        <MapThumb large />
        <span style={{ left: '30%', top: '30%' }}><Marker kind="shop" /></span>
        <span style={{ left: '66%', top: '52%' }}><Marker kind="museum" /></span>
      </div>
    )}
    <div className="page-dots"><i className="on" /><i /><i /><i /></div>
    <div className="post-actions">
      <span><Icon name="heart" />31</span><span><Icon name="bookmark" />24</span><span><Icon name="footprints" />18</span>
    </div>
    <h3>점심 먹고 한 바퀴</h3>
    <small>32분 · 2.1km · 출발점까지 120m</small>
    <p>점심 먹고 회사 근처를 가볍게 도는 코스예요. 중간에 소품샵이랑 작은 미술관이 있어서 구경하다 보면 금방이에요.</p>
  </article>
);
