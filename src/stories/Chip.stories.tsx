import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Chip } from '../components/Chip';
import { Page, Section, code, value } from './Layout';

const specs = [
  ['여백', 'PaddingValues(horizontal = 12.dp, vertical = 8.dp)'],
  ['모서리', 'RoundedCornerShape(6.dp)'],
  ['글자', '16.sp / Medium (선택 Bold)'],
  ['기본', '배경 #e3f7ef, 글자 #047857'],
  ['선택', '배경 #047857, 글자 #ffffff'],
  ['누르는 영역', '최소 48.dp'],
];
const row = { display: 'flex', flexWrap: 'wrap', gap: 8 } as const;

function Demo() {
  const [on, setOn] = useState('30분');
  return (
    <div style={row}>
      {['30분', '1시간', '직접'].map((t) => (
        <Chip key={t} selected={on === t} onClick={() => setOn(t)}>{t}</Chip>
      ))}
    </div>
  );
}

const meta: Meta = { title: 'Primitives/Chip' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Chip" desc="시간, 장소 종류를 고르는 칩.">
      <Section title="상태" hint="기본 / 선택">
        <div style={row}>
          <Chip>카페</Chip>
          <Chip selected>소품샵</Chip>
        </div>
      </Section>
      <Section title="눌러 보기" hint="하나만 선택">
        <Demo />
      </Section>
      <Section title="Compose로 옮길 값" hint="1px = 1dp">
        <div>
          {specs.map(([k, v]) => (
            <div key={k} style={{ display: 'grid', gridTemplateColumns: '8rem 1fr', padding: '8px 0' }}>
              <span style={value}>{k}</span>
              <code style={code}>{v}</code>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};
