import type { Meta, StoryObj } from '@storybook/react';
import type { CSSProperties } from 'react';
import { Page, Section, code, grid, ui, value } from './Layout';

// CSS 변수의 실제 값 (1px = 1dp)
const val = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim().replace(/px/g, 'dp');

const box = (label: string, v: string, style: CSSProperties) => (
  <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: 16, textAlign: 'center' }}>
    <div style={{ width: 96, height: 64, background: ui.surface, border: `1px solid ${ui.line}`, ...style }} />
    <code style={code}>{label}</code>
    <span style={value}>{v}</span>
  </div>
);

const meta: Meta = { title: 'Tokens/Radius & Shadow' };
export default meta;

export const All: StoryObj = {
  name: '전체',
  render: () => (
    <Page title="Radius & Shadow Tokens" desc="모서리와 그림자는 값만 봐서는 감이 안 온다. 같은 네모에 적용해 나란히 둔다.">
      <Section title="Radius" hint="--radius-*">
        <div style={grid('10rem')}>
          {['chip', 'button', 'card'].map((n) => box(`--radius-${n}`, val(`--radius-${n}`), { borderRadius: `var(--radius-${n})` }))}
          {box('--radius-sheet (위쪽만)', val('--radius-sheet'), { borderRadius: 'var(--radius-sheet) var(--radius-sheet) 0 0' })}
          {box('--radius-full', val('--radius-full'), { borderRadius: 'var(--radius-full)' })}
        </div>
      </Section>
      <Section title="Shadow" hint="--shadow-*">
        <div style={grid('10rem')}>
          {['map-overlay', 'sheet'].map((n) => box(`--shadow-${n}`, val(`--shadow-${n}`), { boxShadow: `var(--shadow-${n})`, border: 'none' }))}
        </div>
      </Section>
    </Page>
  ),
};
