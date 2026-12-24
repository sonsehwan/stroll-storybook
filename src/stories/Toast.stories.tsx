import type { Meta, StoryObj } from '@storybook/react';
import { Toast } from '../components/Composites';
import { compare, one } from './Layout';

const short = <Toast>커뮤니티에 올렸어요</Toast>;
const long = <Toast>등록 신청을 보냈어요. 결과는 마이 &gt; 내 제보에서 볼 수 있어요</Toast>;

const meta: Meta = { title: 'Components/Toast' };
export default meta;

export const Default: StoryObj = one(short);
export const TwoLines: StoryObj = { name: '두 줄', ...one(long) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Toast', '잠깐 뜨는 알림.', [['한 줄', short], ['두 줄', long]], [['토스트', '배경 #111111, 모서리 24.dp, 16.sp']]),
};
