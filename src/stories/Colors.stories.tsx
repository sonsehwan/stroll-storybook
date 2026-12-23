import type { Meta, StoryObj } from '@storybook/react';
import { useLayoutEffect, useRef, useState } from 'react';
import { Page, Section, card, code, grid, ui, value } from './Layout';

const lum = (c: string) => {
  const [r, g, b] = c.match(/[\d.]+/g)!.slice(0, 3).map((v) => {
    const s = Number(v) / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const grade = (r: number) => (r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? '큰 글자만' : '미달');

const isText = (n: string) => /^(on-|text)|placeholder|label/.test(n);
// on-x는 x 위에, text-inverse는 primary 위에, 나머지 글자색은 surface 위에 올려 잰다
const pairOf = (n: string) =>
  n.startsWith('on-') ? n.slice(3) : n === 'text-inverse' ? 'primary' : 'surface';

function Token({ name }: { name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [info, setInfo] = useState('');
  const text = isText(name);
  useLayoutEffect(() => {
    const cs = getComputedStyle(ref.current!);
    const raw = cs.getPropertyValue(`--color-${name}`).trim();
    if (!text) return setInfo(`${raw} (${cs.backgroundColor})`);
    const r = contrast(cs.color, cs.backgroundColor);
    setInfo(`${raw} (${cs.color}) · ${r.toFixed(2)} ${grade(r)}`);
  }, [name, text]);
  return (
    <div style={card}>
      <div
        ref={ref}
        style={{
          height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', font: 'var(--text-label)',
          background: `var(--color-${text ? pairOf(name) : name})`,
          color: text ? `var(--color-${name})` : undefined,
        }}
      >
        {text && 'Aa 가나다 123'}
      </div>
      <div style={{ padding: 12, borderTop: `1px solid ${ui.lineSubtle}`, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <code style={code}>--color-{name}</code>
        <span style={value}>{info}</span>
      </div>
    </div>
  );
}

type Group = { title: string; hint: string; names: string[] };
const roles: Group[] = [
  { title: 'Primary — 브랜드 기본 액션', hint: '--color-primary-*', names: ['primary', 'primary-active', 'primary-subtle', 'primary-decor'] },
  { title: 'Danger — 오류 / 되돌리기 어려운 동작', hint: '--color-danger-*', names: ['danger', 'danger-active', 'danger-subtle'] },
  { title: 'Warning — 복귀·도착 시각 경고', hint: '--color-warning-*', names: ['warning', 'warning-subtle'] },
  { title: 'On-color — 채운 배경 위 글자색', hint: '--color-on-*', names: ['on-primary', 'on-primary-subtle', 'on-danger', 'on-danger-subtle', 'on-warning-subtle'] },
];
const neutrals: Group[] = [
  { title: 'Surface — 배경 / 면', hint: '--color-background / surface-*', names: ['background', 'surface', 'surface-muted', 'surface-overlay'] },
  { title: 'Text', hint: '--color-text-*', names: ['text', 'text-secondary', 'text-muted', 'text-disabled', 'text-inverse', 'text-link'] },
  { title: 'Border', hint: '--color-border-* / focus-ring', names: ['border', 'border-subtle', 'border-focus', 'border-error', 'focus-ring'] },
  { title: 'Input', hint: '--color-input-*', names: ['input-bg', 'input-bg-disabled', 'input-placeholder', 'input-label'] },
  { title: 'Map — 지도 선 / 장소 마커', hint: '--color-map-* / marker-*', names: ['map-course', 'map-course-casing', 'map-walked', 'marker-cafe', 'marker-food', 'marker-museum', 'marker-shop', 'marker-new'] },
];

const Groups = ({ groups }: { groups: Group[] }) => (
  <Page title="Color Tokens" desc="토큰 이름과 계산된 실제 값을 같이 보여준다. on-* 칸에는 짝이 되는 배경과의 대비를 함께 적었다.">
    {groups.map((g) => (
      <Section key={g.title} title={g.title} hint={g.hint}>
        <div style={grid('15rem')}>{g.names.map((n) => <Token key={n} name={n} />)}</div>
      </Section>
    ))}
  </Page>
);

const meta: Meta = { title: 'Tokens/Colors' };
export default meta;
type Story = StoryObj;

export const All: Story = { name: '전체', render: () => <Groups groups={[...roles, ...neutrals]} /> };
export const Roles: Story = { name: '역할색 (primary/danger/warning)', render: () => <Groups groups={roles} /> };
export const Neutrals: Story = { name: '중립색 (surface/text/border/input/map)', render: () => <Groups groups={neutrals} /> };
