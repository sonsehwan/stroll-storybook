import type { Meta, StoryObj } from '@storybook/react';
import { ListRow, MapThumb } from '../components/Composites';
import { PlaceIcon } from '../components/Primitives';
import { Page, Section, Specs, phone } from './Layout';

const meta: Meta = { title: 'Components/List Row' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="List Row" desc="아이콘 행과 지도 썸네일 행.">
      <Section title="아이콘" hint="List Row">
        <div style={phone}>
          <ListRow lead={<PlaceIcon kind="brand" />} title="현재 위치" meta="성수동2가 · 출발" />
          <ListRow lead={<PlaceIcon kind="cafe" />} title="블루보틀 성수" meta="카페 · 120m" />
        </div>
      </Section>
      <Section title="썸네일" hint="코스 / 걸은 기록">
        <div style={phone}>
          <ListRow lead={<MapThumb />} title="점심 먹고 한 바퀴" meta="32분 · 2.1km" />
          <ListRow lead={<MapThumb walked />} title="12월 3일 산책" meta="34분 · 2.3km" />
        </div>
      </Section>
      <Specs items={[
        ['행', '상하 16.dp, 간격 16.dp, 아래 구분선 #e5e8ec'],
        ['글자', '제목 16.sp Medium, 보조 14.sp #6b7280'],
        ['썸네일', '64 × 48.dp, 모서리 8.dp'],
      ]} />
    </Page>
  ),
};
