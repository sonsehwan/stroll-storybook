import type { Meta, StoryObj } from '@storybook/react';
import { ListRow, MapThumb } from '../components/Composites';
import { PlaceIcon } from '../components/Primitives';
import { compare, one } from './Layout';

const icon = <ListRow lead={<PlaceIcon kind="brand" />} title="현재 위치" meta="성수동2가 · 출발" />;
const course = <ListRow lead={<MapThumb />} title="점심 먹고 한 바퀴" meta="32분 · 2.1km" />;
const record = <ListRow lead={<MapThumb walked />} title="12월 3일 산책" meta="34분 · 2.3km" />;

const meta: Meta = { title: 'Components/List Row' };
export default meta;

export const Default: StoryObj = one(icon);
export const CourseThumb: StoryObj = { name: '코스 썸네일', ...one(course) };
export const RecordThumb: StoryObj = { name: '걸은 기록 썸네일', ...one(record) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('List Row', '아이콘 행과 지도 썸네일 행.', [['아이콘', icon], ['코스 썸네일', course], ['걸은 기록 썸네일', record]], [
    ['행', '상하 16.dp, 간격 16.dp, 아래 구분선 #e5e8ec'],
    ['글자', '제목 16.sp Medium, 보조 14.sp #6b7280'],
    ['썸네일', '64 × 48.dp, 모서리 8.dp'],
  ]),
};
