import type { Meta, StoryObj } from '@storybook/react';
import { CalendarDay, type DayLevel } from '../components/Composites';
import { Legend } from '../components/Extras';
import { Page, Section, Specs, row } from './Layout';

const levels: DayLevel[] = ['none', 'low', 'mid', 'high', 'future'];

const meta: Meta = { title: 'Components/Calendar Day' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Calendar Day" desc="걸은 양에 따라 진해지는 달력 칸.">
      {[false, true].map((selected) => (
        <Section key={String(selected)} title={selected ? '선택' : '기본'} hint={levels.join(' / ')}>
          <div style={row}>
            {levels.filter((l) => !selected || l !== 'future').map((l) => <CalendarDay key={l} day={9} level={l} selected={selected} />)}
          </div>
        </Section>
      ))}
      <Section title="범례" hint="Legend Item (8-10 ~ 8-12)"><Legend /></Section>
      <Specs items={[
        ['칸', '40 × 44.dp, 모서리 6.dp, 14.sp'],
        ['단계 색', 'low #13bd7e, mid·high #047857(흰 글자), high는 발자국 14.dp'],
        ['선택', '테두리 2.dp #111111'],
      ]} />
    </Page>
  ),
};
