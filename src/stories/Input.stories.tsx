import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Input, Switch } from '../components/Primitives';
import { Page, Section, Specs, phone, row } from './Layout';

function Toggle({ initial }: { initial: boolean }) {
  const [on, setOn] = useState(initial);
  return <Switch on={on} label="구경하기" onClick={() => setOn(!on)} />;
}

const meta: Meta = { title: 'Primitives/Input & Switch' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Input & Switch" desc="입력 칸과 켬/끔 스위치.">
      <Section title="입력 칸" hint="기본 / 입력됨 / 오류 / 비활성 (눌러 보면 포커스)">
        <div style={phone}>
          <Input placeholder="점심 먹고 한 바퀴" aria-label="코스 이름" />
          <Input defaultValue="산책하는 고양이" aria-label="닉네임" />
          <Input invalid defaultValue="산책하는 고양이" aria-label="닉네임 오류" />
          <Input disabled placeholder="비활성" aria-label="비활성 칸" />
        </div>
      </Section>
      <Section title="스위치" hint="켬 / 끔"><div style={row}><Toggle initial /><Toggle initial={false} /></div></Section>
      <Specs items={[
        ['입력 칸', '높이 48.dp, 모서리 12.dp, 좌우 12.dp, 16.sp'],
        ['입력 테두리', '1.dp. 포커스 #047857, 오류 #dc2626'],
        ['스위치', '52 × 32.dp, 손잡이 26.dp, 켬 #047857'],
      ]} />
    </Page>
  ),
};
