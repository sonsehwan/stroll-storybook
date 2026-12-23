import type { Meta, StoryObj } from '@storybook/react';
import { ArrivalPanel, ConditionSummary, LegendItem, NewRoads, WalkPanel } from '../components/Extras';
import { Page, Section, Specs, phone, row } from './Layout';

const meta: Meta = { title: 'Components/Walk' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Walk" desc="산책 중 패널과 지도 위 요약.">
      <Section title="산책 중 패널" hint="Walk Panel"><div style={phone}><WalkPanel /></div></Section>
      <Section title="도착 패널" hint="Arrival Panel"><div style={phone}><ArrivalPanel /></div></Section>
      <Section title="요약 · 범례" hint="Condition Summary / Legend Item"><div style={row}><ConditionSummary /><LegendItem /></div></Section>
      <Section title="새로 걸은 길" hint="New Roads"><div style={phone}><NewRoads /></div></Section>
      <Specs items={[['패널', '여백 16 × 20.dp(아래 24), 간격 16.dp, 그림자'], ['산책 중 버튼', '높이 64.dp']]} />
    </Page>
  ),
};
