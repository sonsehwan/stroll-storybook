import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { CourseCard, Stat, TotalsCard } from '../components/Composites';
import { ConditionSummary } from '../components/Extras';
import { Page, Section, Specs, row } from './Layout';

function Courses() {
  const [on, setOn] = useState('코스 A');
  return (
    <div style={row}>
      {['코스 A', '코스 B'].map((n) => (
        <div key={n} onClick={() => setOn(n)}>
          <CourseCard name={n} newRate="새 길 78%" meta="32분 · 2.1km · 경유지 4곳" selected={on === n} />
        </div>
      ))}
    </div>
  );
}

const meta: Meta = { title: 'Components/Card' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Card" desc="코스 후보 카드, 기록 숫자, 합계 카드.">
      <Section title="코스 후보 카드" hint="눌러서 선택"><Courses /></Section>
      <Section title="N바퀴 · 시간 넘음" hint="2-4">
        <div style={row}>
          <CourseCard name="코스 A · 2바퀴" newRate="새 길 78%" meta="걷기 50분 · 3.6km · 한 바퀴 1.8km" selected />
          <CourseCard name="코스 A · 3바퀴" newRate="15분 넘음" meta="걷기 75분 · 5.4km · 3:45 도착" warn />
        </div>
      </Section>
      <Section title="조건 요약" hint="Condition Summary (2-1 ~ 2-6)"><ConditionSummary /></Section>
      <Section title="기록 숫자"hint="Stat"><div style={row}><Stat value="18" unit="분" label="남은 시간" /></div></Section>
      <Section title="합계 카드" hint="Totals Card"><TotalsCard /></Section>
      <Specs items={[
        ['코스 카드', '너비 280.dp, 여백 20.dp, 모서리 24.dp, 간격 12.dp'],
        ['카드 선택', '배경 #e3f7ef, 테두리 #047857 (기본 #f0f2f5)'],
        ['기록 숫자', '숫자 40.sp Bold(tabular), 단위 20.sp, 설명 16.sp'],
        ['합계 카드', '배경 #f7f8fa, 여백 20 × 16.dp, 숫자 24.sp'],
      ]} />
    </Page>
  ),
};
