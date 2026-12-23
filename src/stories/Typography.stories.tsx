import type { Meta, StoryObj } from '@storybook/react';
import { useLayoutEffect, useRef, useState } from 'react';
import { Page, Section, code, ui, value } from './Layout';

const styles = [
  ['display', '산책 시간·걸은 거리, 완료 기록 (숫자 폭 고정)'],
  ['title', '화면 제목'],
  ['heading', '섹션·카드 제목'],
  ['subheading', '시트 제목, 장소 이름'],
  ['body', '본문, 목록'],
  ['label', '버튼, 강조 라벨'],
  ['caption', '보조 정보, 거리·시간 메타'],
  ['caption-strong', '섹션 라벨, 라벨 옆 링크, 제목 아래 시각'],
  ['small', '배지, 지도 라벨'],
];

// 실제 적용된 값을 읽어 "24sp / 700 / 행간 32" 형식으로 보여 준다 (1px = 1sp)
function Sample({ n, use }: { n: string; use: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [spec, setSpec] = useState('');
  useLayoutEffect(() => {
    const cs = getComputedStyle(ref.current!);
    setSpec(`${parseFloat(cs.fontSize)}sp / ${cs.fontWeight} / 행간 ${parseFloat(cs.lineHeight)}`);
  }, [n]);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(12rem, 16rem) 1fr', gap: 16, alignItems: 'baseline', padding: '16px 0', borderBottom: `1px solid ${ui.lineSubtle}` }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <code style={code}>--text-{n}</code>
        <span style={value}>{spec}</span>
        <span style={{ fontSize: 12, color: ui.muted }}>{use}</span>
      </div>
      <div ref={ref} style={{ font: `var(--text-${n})`, fontVariantNumeric: n === 'display' ? 'tabular-nums' : undefined }}>
        32:15 · 2.4km 산책 가나다
      </div>
    </div>
  );
}

const meta: Meta = { title: 'Tokens/Typography' };
export default meta;

export const All: StoryObj = {
  name: '전체',
  render: () => (
    <Page title="Typography Tokens" desc="글자 토큰을 실제 문장으로 찍어 크기 차이를 눈으로 비교한다.">
      <Section title="글자 스타일" hint="--text-*">
        <div>{styles.map(([n, use]) => <Sample key={n} n={n} use={use} />)}</div>
      </Section>
    </Page>
  ),
};
