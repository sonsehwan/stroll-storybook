import type { Meta, StoryObj } from '@storybook/react';
import { MapButton } from '../components/Primitives';
import { compare, inline, one } from './Layout';

const base = inline(<MapButton label="내 위치" />);
const walk = inline(<MapButton walk label="내 위치" />);
const on = inline(<MapButton icon="store" on label="인근 가게" />);

const meta: Meta = { title: 'Primitives/Map Button' };
export default meta;

export const Default: StoryObj = one(base);
export const Walk: StoryObj = { name: '산책 중', ...one(walk) };
export const On: StoryObj = { name: '켬', ...one(on) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Map Button', '지도 위 원형 버튼.', [['기본', base], ['산책 중', walk], ['켬 (4-4)', on]], [['지도 버튼', '48.dp / 64.dp CircleShape, 그림자']]),
};
