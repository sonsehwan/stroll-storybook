import type { Meta, StoryObj } from '@storybook/react';
import { Review } from '../components/Extras';
import { compare, one } from './Layout';

const meta: Meta = { title: 'Components/Review' };
export default meta;

export const Default: StoryObj = one(<Review kind={1} />);
export const MinePhoto: StoryObj = { name: '내 리뷰 · 사진', ...one(<Review kind={2} />) };
export const SidePhoto: StoryObj = { name: '옆 사진', ...one(<Review kind={3} />) };
export const MineText: StoryObj = { name: '내 리뷰 · 글', ...one(<Review kind={4} />) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Review', '리뷰 네 가지 모양.', [
    ['장소 상세 (6-x)', <Review kind={1} />], ['내 리뷰 · 사진 (10-15)', <Review kind={2} />],
    ['옆 사진 (6-1)', <Review kind={3} />], ['내 리뷰 · 글 (10-15)', <Review kind={4} />],
  ], [['행', '상하 14.dp, 간격 8.dp, 아래 구분선'], ['사진', '72.dp, 간격 8.dp']]),
};
