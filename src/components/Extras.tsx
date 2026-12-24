// Figma Components 보드에 2026-12-24 추가된 컴포넌트
import type { ReactNode } from 'react';
import { Button } from './Button';
import { MapThumb, PhotoThumb, Stat } from './Composites';
import { Icon, type IconName } from './Icon';
import { PlaceIcon, Switch, Tag, type PlaceKind } from './Primitives';
import './components.css';
import './extras.css';

/* 버튼류 */
export const TextButton = ({ children, danger }: { children: ReactNode; danger?: boolean }) => (
  <button type="button" className={`text-btn${danger ? ' danger' : ''}`}>{children}</button>
);
export const PickerButton = ({ children }: { children: ReactNode }) => <button type="button" className="picker-btn">{children}</button>;
export const EndButton = () => <button type="button" className="end-btn">끝내기</button>;
export const DisabledButton = ({ children }: { children: ReactNode }) => <button type="button" className="disabled-btn" disabled>{children}</button>;
export const IconButton = ({ icon, label }: { icon: IconName; label: string }) => (
  <button type="button" className="icon-btn" aria-label={label}><Icon name={icon} size={icon === 'pencil' ? 20 : 24} /></button>
);
export const NearbyPill = ({ count }: { count: number }) => (
  <button type="button" className="pill pill-nearby"><Icon name="store" size={20} />인근 가게 {count}곳</button>
);
export const ViewToggle = ({ items, active, onChange, full }: { items: string[]; active: string; onChange: (v: string) => void; full?: boolean }) => (
  <div className={`segments${full ? ' segments-full' : ''}`}>
    {items.map((t) => <button type="button" key={t} aria-pressed={t === active} onClick={() => onChange(t)}>{t}</button>)}
  </div>
);

/* 입력류 */
export const SearchField = ({ defaultValue }: { defaultValue?: string }) => (
  <label className="search-field">
    <Icon name="search" size={20} />
    <input defaultValue={defaultValue} placeholder="어디로 갈까요?" aria-label="장소 검색" />
    <Icon name="x" size={20} />
  </label>
);
export const SearchBar = () => (
  <div className="search-bar"><IconButton icon="arrow-left" label="뒤로" /><SearchField defaultValue="성수" /></div>
);
export const SearchPill = () => <button type="button" className="pill search-pill"><Icon name="search" />동네·장소로 이동</button>;
export const Textarea = ({ defaultValue }: { defaultValue: string }) => <textarea className="textarea" defaultValue={defaultValue} aria-label="리뷰 내용" />;
export const DateField = ({ label, value }: { label: string; value: string }) => (
  <button type="button" className="date-field"><small>{label}</small>{value}</button>
);
export const PeriodNav = ({ label }: { label?: string }) =>
  label ? (
    <div className="month-nav">
      <Icon name="chevron-left" /><strong>{label}</strong><span className="off"><Icon name="chevron-right" /></span>
    </div>
  ) : (
    <div className="period-nav"><DateField label="시작일" value="2026.11.3" />~<DateField label="종료일" value="2026.11.20" /></div>
  );
export const ToggleRow = ({ on, onClick }: { on: boolean; onClick: () => void }) => (
  <div className="toggle-row">
    <span>구경하기<small>카페·소품샵 <b>바꾸기</b></small></span>
    <Switch on={on} label="구경하기" onClick={onClick} />
  </div>
);
export const AgreeRow = ({ children }: { children: ReactNode }) => (
  <button type="button" className="agree-row"><span>{children}</span><Icon name="chevron-right" /></button>
);
export const Rating = ({ value, large, onChange }: { value: number; large?: boolean; onChange?: (v: number) => void }) => (
  <span className="rating" style={large ? { gap: 8 } : undefined}>
    {[1, 2, 3, 4, 5].map((n) => (
      <span key={n} className={n <= value ? 'on' : ''} onClick={() => onChange?.(n)}><Icon name="star" size={large ? 40 : 14} /></span>
    ))}
  </span>
);

/* 프로필 */
export const Avatar = () => (
  <span className="avatar"><Icon name="user" size={40} /><span><Icon name="camera" size={18} /></span></span>
);
export const AvatarSmall = ({ size = 36 }: { size?: number }) => <span className="avatar-small" style={{ width: size, height: size }} />;
export const ProfilePhoto = () => (
  <div className="profile-photo"><Avatar /><TextButton>프로필 사진 바꾸기</TextButton></div>
);
export const AuthorRow = ({ mine }: { mine?: boolean }) => (
  <div className="author-row">
    <AvatarSmall size={28} />
    <strong>산책하는 고양이{mine && ' (나)'}</strong>
    <small>12월 3일 올림</small>
    <span className={mine ? 'muted' : ''}><Icon name="heart" />31</span>
  </div>
);
export const CountsRow = () => (
  <div className="counts-row">
    <Icon name="bookmark" size={18} />24명이 가져갔어요
    <Icon name="footprints" size={18} />18명이 걸었어요
  </div>
);

/* 산책 중 */
const walkStates = {
  next: { icon: 'store', sub: '다음 들를 곳', title: '모노 소품샵 · 300m', time: '12:34', km: '0.9', until: '3:30까지 돌아오기' },
  lap: { icon: 'store', sub: '2/3바퀴 · 다음 들를 곳', title: '모노 소품샵 · 300m', time: '37:12', km: '2.8', until: '3:45까지 돌아오기 · 3바퀴' },
  back: { icon: 'undo', sub: '출발점으로 돌아가는 중', title: '가장 빠른 길 · 600m', time: '15:08', km: '1.1', until: '3:30까지 돌아오기' },
  more: { icon: 'footprints', sub: '더 걷는 중', title: '도착 뒤에도 기록 중', time: '41:20', km: '2.8', until: '' },
} as const;
export const WalkPanel = ({ state = 'next' }: { state?: keyof typeof walkStates }) => {
  const s = walkStates[state];
  return (
    <div className="panel">
      <div className="panel-next">
        <span><Icon name={s.icon} /></span>
        <div><small>{s.sub}</small><strong>{s.title}</strong></div>
        <EndButton />
      </div>
      <hr />
      <div className="panel-stats">
        <Stat value={s.time} unit="" label="산책 시간" />
        <Stat value={s.km} unit="km" label="걸은 거리" />
        {state === 'lap' && <Stat value="2" unit="/3바퀴" label="지금 바퀴" />}
      </div>
      {s.until && <p><Icon name="timer" size={20} />{s.until}</p>}
    </div>
  );
};
export const ArrivalPanel = ({ laps }: { laps?: boolean }) => (
  <div className="panel panel-arrival">
    <span><Icon name="flag" size={28} /></span>
    <h3>도착했어요</h3>
    <p>{laps ? '3바퀴 · 5.4km' : '34:12 · 2.3km'} 걸었어요</p>
    <Button large>산책 끝내기</Button>
    <Button large variant="secondary">{laps ? '한 바퀴 더 · 약 25분' : '더 걷기'}</Button>
  </div>
);
export const ConditionSummary = () => (
  <button type="button" className="pill summary-pill"><Icon name="sliders" size={20} />30분 · 돌아오기 · 카페·소품샵</button>
);
export const Legend = () => (
  <div className="legend-row">
    {(['20분 미만', '20~40분', '40분 이상'] as const).map((t, i) => (
      <span key={t} className="legend">
        <i style={i === 0 ? { background: 'var(--color-primary-decor)' } : undefined} />
        {i === 2 && <Icon name="footprints" size={12} />}{t}
      </span>
    ))}
  </div>
);
export const NewRoads = () => (
  <div className="new-roads">
    <strong>새로 걸은 길 1.2km</strong>
    <div><span><i />처음 걸은 길</span><span><i style={{ opacity: 0.35 }} />전에 걸어본 길 1.1km</span></div>
  </div>
);

/* 정보 */
export const SectionHeader = ({ title, scope }: { title: string; scope: string }) => (
  <div className="section-header"><strong>{title}</strong><small>{scope}</small></div>
);
export const BestRow = () => (
  <button type="button" className="best-row">
    <span>가장 긴 거리<small>11월 21일</small></span><b>2.9km</b><Icon name="chevron-right" size={20} />
  </button>
);
export const Summary = ({ title = '모노 소품샵', meta = '★ 4.6' }: { title?: string; meta?: string }) => (
  <div className="summary"><strong>{title}</strong><small>{meta}</small></div>
);
export const PlaceHeader = ({ kind = 'shop' }: { kind?: PlaceKind }) => (
  <div className="place-header">
    <PlaceIcon kind={kind} />
    <div><strong>모노 소품샵</strong><small>소품샵 · 오늘 오후 3:12에 지나감</small></div>
  </div>
);
export const StateIcon = ({ icon = 'scan' }: { icon?: IconName }) => <span className="state-icon"><Icon name={icon} size={28} /></span>;
export const EmptyState = () => (
  <div className="empty">
    <span className="state-icon"><Icon name="users" /></span>
    <strong>올린 게시물이 없어요</strong>
    <p>내가 만든 코스를 걸은 뒤<br />산책 기록에서 커뮤니티에 올릴 수 있어요</p>
    <div><Button variant="secondary">산책 기록 보기</Button></div>
  </div>
);
export const MenuItem = () => <button type="button" className="menu-item"><Icon name="trash" size={20} />기록 지우기</button>;

/* 목록 동작 */
export const DeleteAction = () => <button type="button" className="delete-action"><Icon name="trash" />지우기</button>;
export const SwipeRow = () => (
  <div className="swipe-row">
    <div>
      <MapThumb />
      <span>퇴근길 공원 돌기<small>45분 · 3.0km · 성수역까지</small></span>
      <Icon name="chevron-right" />
    </div>
    <DeleteAction />
  </div>
);
export const Snackbar = ({ children = '코스를 지웠어요', undo = true }: { children?: ReactNode; undo?: boolean }) => (
  <div className="snackbar" role="status">{children}{undo && <button type="button">되돌리기</button>}</div>
);
export const InputDialog = () => (
  <div className="dialog" role="dialog" aria-label="닉네임 바꾸기">
    <h3>닉네임 바꾸기</h3>
    <input className="input" defaultValue="산책하는 고양이" aria-label="닉네임" />
    <small>7/12자 · 한글, 영문, 숫자</small>
    <div><Button large variant="secondary">취소</Button><Button large>저장</Button></div>
  </div>
);

/* 리뷰. 1·3: 장소 상세(작성자), 2·4: 내 리뷰(장소) */
const reviewText = '작은 엽서랑 문구가 많아요. 산책하다 들르기 딱 좋은 크기';
export const Review = ({ kind }: { kind: 1 | 2 | 3 | 4 }) => {
  const byPlace = kind === 2 || kind === 4;
  return (
    <article className="review">
      <header>
        {byPlace ? <PlaceIcon kind={kind === 2 ? 'cafe' : 'shop'} /> : <AvatarSmall size={28} />}
        <strong>{kind === 2 ? '카페 온도' : kind === 4 ? '모노 소품샵' : '산책러 지은'}</strong>
        <Tag>산책 중 방문</Tag>
        <small>{byPlace ? '11월 28일' : '11월 18일'}</small>
        {kind !== 3 && <Icon name="more-vertical" size={20} />}
      </header>
      <Rating value={5} />
      {kind === 3 ? (
        <div className="review-side"><p>{reviewText}</p><PhotoThumb /></div>
      ) : (
        kind !== 2 && <p>{reviewText}</p>
      )}
      {(kind === 1 || kind === 2) && (
        <div className="review-photos">{Array.from({ length: kind === 1 ? 3 : 2 }, (_, i) => <PhotoThumb key={i} />)}</div>
      )}
    </article>
  );
};

/* 날짜 고르기 */
export const Weekdays = () => <div className="weekdays">{[...'일월화수목금토'].map((d) => <span key={d}>{d}</span>)}</div>;
export const MonthRow = ({ years }: { years?: boolean }) => (
  <div className="month-row">
    <strong>2026년 11월 {years ? '▴' : '▾'}</strong>
    {!years && <><Icon name="chevron-left" /><Icon name="chevron-right" /></>}
  </div>
);
export const MonthNav = () => (
  <div className="month-nav">
    <Icon name="chevron-left" /><strong>2026년 12월</strong><span className="off"><Icon name="chevron-right" /></span>
  </div>
);
export const DatePickerDialog = ({ years }: { years?: boolean }) => (
  <div className="date-dialog" role="dialog" aria-label="시작일 선택">
    <div className="date-head"><small>시작일 선택</small><strong>11월 3일 (화)</strong></div>
    <hr />
    <MonthRow years={years} />
    {years ? (
      <div className="year-grid">{Array.from({ length: 11 }, (_, i) => 2016 + i).map((y) => <span key={y} className={y === 2026 ? 'on' : ''}>{y}</span>)}</div>
    ) : (
      <>
        <Weekdays />
        <div className="date-grid">{Array.from({ length: 30 }, (_, i) => <span key={i} className={i === 2 ? 'on' : ''}>{i + 1}</span>)}</div>
      </>
    )}
    <div className="date-actions"><PickerButton>취소</PickerButton><PickerButton>확인</PickerButton></div>
  </div>
);
