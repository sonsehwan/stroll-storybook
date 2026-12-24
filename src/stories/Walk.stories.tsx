import type { Meta, StoryObj } from '@storybook/react';
import { ArrivalPanel, WalkPanel } from '../components/Extras';
import { MapButton } from '../components/Primitives';
import { Page, Section, Specs, phone, row } from './Layout';

const meta: Meta = { title: 'Components/Walk' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Walk" desc="산책 중 화면의 패널과 지도 버튼.">
      {([['next', '다음 들를 곳 (4-1)'], ['lap', 'N바퀴 (4-17)'], ['back', '돌아가는 중'], ['more', '더 걷기']] as const).map(([state, title]) => (
        <Section key={state} title={title} hint="Walk Panel"><div style={phone}><WalkPanel state={state} /></div></Section>
      ))}
      <Section title="도착 패널" hint="Arrival Panel (4-15 / 4-19)"><div style={row}><div style={phone}><ArrivalPanel /></div><div style={phone}><ArrivalPanel laps /></div></div></Section>
      <Section title="인근 가게 버튼" hint="끔 / 켬 (4-4)"><div style={row}><MapButton icon="store" label="인근 가게" /><MapButton icon="store" on label="인근 가게" /></div></Section>
      <Specs items={[['패널', '여백 16 × 20.dp(아래 24), 간격 16.dp, 그림자'], ['버튼', '높이 64.dp']]} />
    </Page>
  ),
};
