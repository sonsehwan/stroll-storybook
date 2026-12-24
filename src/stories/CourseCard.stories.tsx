import type { Meta, StoryObj } from '@storybook/react';
import { CourseCard } from '../components/Composites';
import { compare, one } from './Layout';

const plain = <CourseCard name="코스 A" newRate="새 길 78%" meta="32분 · 2.1km · 경유지 4곳" />;
const selected = <CourseCard name="코스 A" newRate="새 길 78%" meta="32분 · 2.1km · 경유지 4곳" selected />;
const laps = <CourseCard name="코스 A · 2바퀴" newRate="새 길 78%" meta="걷기 50분 · 3.6km · 한 바퀴 1.8km" />;
const over = <CourseCard name="코스 A · 3바퀴" newRate="15분 넘음" meta="걷기 75분 · 5.4km · 3:45 도착" warn />;

const meta: Meta = { title: 'Components/Course Card' };
export default meta;

export const Default: StoryObj = one(plain);
export const Selected: StoryObj = { name: '선택', ...one(selected) };
export const Laps: StoryObj = { name: 'N바퀴', ...one(laps) };
export const Over: StoryObj = { name: '시간 넘음', ...one(over) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Course Card', '코스 후보 카드 (2-x).', [['기본', plain], ['선택', selected], ['N바퀴', laps], ['시간 넘음', over]], [
    ['코스 카드', '너비 280.dp, 여백 20.dp, 모서리 24.dp, 간격 12.dp'],
    ['카드 선택', '배경 #e3f7ef, 테두리 #047857 (기본 #f0f2f5)'],
  ]),
};
