import type { Meta, StoryObj } from '@storybook/react';
import { Tag } from '../components/Primitives';
import { compare, inline, one } from './Layout';

const brand = inline(<Tag>새 길 78%</Tag>);
const neutral = inline(<Tag tone="neutral">확인 중</Tag>);

const meta: Meta = { title: 'Primitives/Tag' };
export default meta;

export const Default: StoryObj = one(brand);
export const Neutral: StoryObj = one(neutral);
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Tag', '상태와 속성 표시.', [['Brand', brand], ['Neutral', neutral]], [['태그', '여백 8 × 4.dp, 모서리 6.dp, 14.sp Bold']]),
};
