import type { Meta, StoryObj } from '@storybook/react';
import { DeleteAction, SwipeRow } from '../components/Extras';
import { compare, inline, one } from './Layout';

const swipe = <SwipeRow />;
const action = inline(<DeleteAction />);

const meta: Meta = { title: 'Components/Swipe Row' };
export default meta;

export const Default: StoryObj = one(swipe);
export const Action: StoryObj = { name: '지우기 버튼', ...one(action) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Swipe Row', '옆으로 밀어서 지우는 행.', [['행 (옆으로 밀기)', swipe], ['지우기 버튼', action]], [['지우기', '너비 88.dp, 배경 #dc2626']]),
};
