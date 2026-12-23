import type { Meta, StoryObj } from '@storybook/react';
import { BestRow, EmptyState, MenuItem, PlaceHeader, SectionHeader, StateIcon, Summary } from '../components/Extras';
import { Page, Section, Specs, phone } from './Layout';

const meta: Meta = { title: 'Components/Info' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Info" desc="구역 제목, 기록 행, 장소 머리, 빈 화면.">
      <Section title="구역 · 기록" hint="Section Header / Best Row"><div style={phone}><SectionHeader title="내 최고 기록" scope="전체 기간" /><BestRow /></div></Section>
      <Section title="장소" hint="Summary / Place Header"><div style={phone}><Summary /><PlaceHeader /></div></Section>
      <Section title="빈 화면" hint="Empty State / State Icon"><div style={phone}><EmptyState /><StateIcon /></div></Section>
      <Section title="메뉴" hint="Menu Item"><MenuItem /></Section>
      <Specs items={[['제목', '18.sp Bold'], ['상태 아이콘', '56.dp 원, 아이콘 28.dp'], ['메뉴 항목', '높이 48.dp, 아이콘 20.dp']]} />
    </Page>
  ),
};
