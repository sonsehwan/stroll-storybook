import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from '../components/Extras';
import { compare, one } from './Layout';

const area = <Textarea defaultValue="작은 엽서랑 문구가 많아요. 산책하다 들르기 딱 좋은 크기" />;

const meta: Meta = { title: 'Components/Textarea' };
export default meta;

export const Default: StoryObj = one(area);
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Textarea', '긴 글 입력.', [['입력됨', area]], [['긴 글', '높이 144.dp, 모서리 12.dp, 여백 16 × 12.dp']]),
};
