import type { Meta, StoryObj } from '@storybook/react';
import { CalendarDay, type DayLevel } from '../components/Composites';
import { Page, Section, Specs, inline, one, row } from './Layout';

const levels: DayLevel[] = ['none', 'low', 'mid', 'high', 'future'];

const meta: Meta = { title: 'Components/Calendar Day' };
export default meta;

export const Default: StoryObj = one(inline(<CalendarDay day={9} level="none" />));
export const Low: StoryObj = { name: '20분 미만', ...one(inline(<CalendarDay day={9} level="low" />)) };
export const Mid: StoryObj = { name: '20~40분', ...one(inline(<CalendarDay day={9} level="mid" />)) };
export const High: StoryObj = { name: '40분 이상', ...one(inline(<CalendarDay day={9} level="high" />)) };
export const Future: StoryObj = { name: '아직 안 온 날', ...one(inline(<CalendarDay day={9} level="future" />)) };
export const Selected: StoryObj = { name: '선택', ...one(inline(<CalendarDay day={9} level="mid" selected />)) };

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
      <Specs items={[
        ['칸', '40 × 44.dp, 모서리 6.dp, 14.sp'],
        ['단계 색', 'low #13bd7e, mid·high #047857(흰 글자), high는 발자국 14.dp'],
        ['선택', '테두리 2.dp #111111'],
      ]} />
    </Page>
  ),
};
