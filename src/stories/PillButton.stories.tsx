import type { Meta, StoryObj } from '@storybook/react';
import { EndButton, NearbyPill } from '../components/Extras';
import { compare, inline, one } from './Layout';

const end = inline(<EndButton />);
const nearby = inline(<NearbyPill count={9} />);

const meta: Meta = { title: 'Primitives/Pill Button' };
export default meta;

export const Default: StoryObj = { name: '끝내기', ...one(end) };
export const Nearby: StoryObj = { name: '인근 가게', ...one(nearby) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Pill Button', '산책 중 화면의 작은 알약 버튼.', [['끝내기', end], ['인근 가게', nearby]], [['알약', '높이 48.dp, CircleShape']]),
};
