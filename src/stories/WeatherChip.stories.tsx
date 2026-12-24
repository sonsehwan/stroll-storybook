import type { Meta, StoryObj } from '@storybook/react';
import { WeatherChip } from '../components/Primitives';
import { compare, inline, one } from './Layout';

const chip = inline(<WeatherChip>18° 맑음 · 산책하기 좋아요</WeatherChip>);

const meta: Meta = { title: 'Primitives/Weather Chip' };
export default meta;

export const Default: StoryObj = one(chip);
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Weather Chip', '홈 지도 위 날씨 (1-x).', [['기본', chip]], [['날씨 칩', '여백 14 × 8.dp, CircleShape, 14.sp, 아이콘 20.dp, 그림자']]),
};
