import type { Meta, StoryObj } from '@storybook/react';
import { NewBadge, Tag, WeatherChip } from '../components/Primitives';
import { Page, Section, Specs, row } from './Layout';

const meta: Meta = { title: 'Primitives/Badge & Tag' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Badge & Tag" desc="새로 생김 배지, 태그, 날씨 칩.">
      <Section title="새로 생김 배지" hint="Badge/New"><NewBadge /></Section>
      <Section title="태그" hint="brand / neutral">
        <div style={row}><Tag>새 길 78%</Tag><Tag tone="neutral">새 길 78%</Tag></div>
      </Section>
      <Section title="날씨 칩" hint="Chip/Weather"><div style={row}><WeatherChip>18° 맑음 · 산책하기 좋아요</WeatherChip></div></Section>
      <Specs items={[
        ['배지', '20.dp CircleShape, 흰 테두리 2.dp, 12.sp Bold'],
        ['태그', '여백 8 × 4.dp, 모서리 6.dp, 14.sp Bold'],
        ['날씨 칩', '여백 14 × 8.dp, CircleShape, 14.sp, 아이콘 20.dp, 그림자'],
      ]} />
    </Page>
  ),
};
