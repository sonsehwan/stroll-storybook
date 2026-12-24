import type { CSSProperties, ReactNode } from 'react';

// 견본집 자체의 모양. 앱 토큰과 섞지 않는다.
export const ui = {
  bg: '#f9fafb', surface: '#ffffff', line: '#e5e7eb', lineSubtle: '#f3f4f6',
  text: '#111827', sub: '#6b7280', muted: '#9ca3af',
};
export const code: CSSProperties = {
  fontFamily: '"SF Mono", SFMono-Regular, Consolas, Menlo, monospace',
  fontSize: 12, lineHeight: 1.5, color: ui.text, wordBreak: 'break-all',
};
export const value: CSSProperties = { ...code, color: ui.sub };
export const card: CSSProperties = {
  border: `1px solid ${ui.line}`, borderRadius: 12, background: ui.surface, overflow: 'hidden',
};
export const grid = (min: string): CSSProperties => ({
  display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(${min}, 1fr))`, gap: 12,
});

export const Page = ({ title, desc, children }: { title: string; desc: string; children: ReactNode }) => (
  <div style={{ minHeight: '100vh', padding: 32, background: ui.bg, color: ui.text, fontFamily: 'var(--font-family)' }}>
    <div style={{ maxWidth: 960, margin: '0 auto' }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0, textAlign: 'center' }}>{title}</h1>
      <p style={{ fontSize: 14, color: ui.sub, marginTop: 8, textAlign: 'center' }}>{desc}</p>
      <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 40 }}>{children}</div>
    </div>
  </div>
);

export const row: CSSProperties = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 16 };
export const phone: CSSProperties = { display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 360 };

/** 360 폭 틀을 가운데에 둔다. 폭이 정해진 부품만 틀 안에서 다시 가운데로 */
const Frame = ({ children }: { children: ReactNode }) => (
  <div className="sb-frame" style={{ ...phone, width: 360, margin: '0 auto' }}>
    <style>{`.sb-frame > :is(.course-card, .dialog, .date-dialog, .post, .totals, .swipe-row, .month-nav) { align-self: center; }
.sb-frame :is(.period-nav, .legend-row) { justify-content: center; }`}</style>
    {children}
  </div>
);
/** 알약·아이콘처럼 늘어나면 안 되는 조각 */
export const inline = (node: ReactNode) => <div style={row}>{node}</div>;
/** 상태 하나만 보여 주는 story */
export const one = (node: ReactNode) => ({
  render: () => (
    <div style={{ display: 'grid', alignContent: 'center', minHeight: '100vh', boxSizing: 'border-box', padding: 32, background: ui.bg, fontFamily: 'var(--font-family)' }}>
      <Frame>{node}</Frame>
    </div>
  ),
});
/** 상태별 비교 story */
export const compare = (title: string, desc: string, items: [string, ReactNode][], specs?: [string, string][]) => ({
  render: () => (
    <Page title={title} desc={desc}>
      {items.map(([label, node]) => <Section key={label} title={label} hint=""><Frame>{node}</Frame></Section>)}
      {specs && <Specs items={specs} />}
    </Page>
  ),
});

export const Specs =({ items }: { items: [string, string][] }) => (
  <Section title="Compose로 옮길 값" hint="1px = 1dp">
    <div style={{ maxWidth: 560, margin: '0 auto' }}>
      {items.map(([k, v]) => (
        <div key={k} style={{ display: 'grid', gridTemplateColumns: '8rem 1fr', padding: '8px 0' }}>
          <span style={value}>{k}</span>
          <code style={code}>{v}</code>
        </div>
      ))}
    </div>
  </Section>
);

export const Section =({ title, hint, children }: { title: string; hint: string; children: ReactNode }) => (
  <section>
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 12, paddingBottom: 8, marginBottom: 16, borderBottom: `1px solid ${ui.line}` }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>{title}</h2>
      <span style={{ fontSize: 12, color: ui.muted }}>{hint}</span>
    </div>
    {children}
  </section>
);
