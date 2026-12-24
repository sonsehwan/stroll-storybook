import type { Meta, StoryObj } from '@storybook/react';
import { EmptyState, StateIcon } from '../components/Extras';
import { compare, inline, one } from './Layout';

const icon = inline(<StateIcon />);

const meta: Meta = { title: 'Components/Empty State' };
export default meta;

export const Default: StoryObj = one(<EmptyState />);
export const Icon: StoryObj = { name: '상태 아이콘', ...one(icon) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Empty State', '빈 화면.', [['빈 화면', <EmptyState />], ['상태 아이콘', icon]], [['상태 아이콘', '56.dp 원, 아이콘 28.dp']]),
};
