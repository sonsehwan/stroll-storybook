import type { Meta, StoryObj } from '@storybook/react';
import type { CSSProperties } from 'react';
import { Page, Section, code, value } from './Layout';

// CSS 변수의 실제 값 (1px = 1dp)
const val = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim().replace(/px/g, 'dp');

const row = (name: string, box: CSSProperties) => (
  <div key={name} style={{ display: 'grid', gridTemplateColumns: 'minmax(9rem, 11rem) minmax(4.5rem, auto) 1fr', gap: 16, alignItems: 'center', padding: '8px 0' }}>
    <code style={code}>--{name}</code>
    <span style={value}>{val(`--${name}`)}</span>
    <div style={{ background: 'var(--color-primary)', borderRadius: 4, ...box }} />
  </div>
);

const meta: Meta = { title: 'Tokens/Spacing' };
export default meta;

export const All: StoryObj = {
  name: '전체',
  render: () => (
    <Page title="Spacing Tokens" desc="--space-*는 간격, 나머지는 화면 여백과 컨트롤 높이다.">
      <Section title="간격" hint="--space-* — 4 / 8 / 12 / 16 / 24 / 32만 쓴다">
        {[1, 2, 3, 4, 6, 8].map((n) => row(`space-${n}`, { width: `var(--space-${n})`, height: 16 }))}
      </Section>
      <Section title="레이아웃" hint="--screen-gutter / *-height">
        {row('screen-gutter', { width: 'var(--screen-gutter)', height: 16 })}
        {['touch-min', 'action-height', 'walk-action-height'].map((n) => row(n, { width: 120, height: `var(--${n})` }))}
      </Section>
    </Page>
  ),
};
