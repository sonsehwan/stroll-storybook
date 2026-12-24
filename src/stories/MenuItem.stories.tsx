import type { Meta, StoryObj } from '@storybook/react';
import { MenuItem } from '../components/Extras';
import { compare, inline, one } from './Layout';

const item = inline(<MenuItem />);

const meta: Meta = { title: 'Components/Menu Item' };
export default meta;

export const Default: StoryObj = one(item);
export const States: StoryObj = { name: '상태별 비교', ...compare('Menu Item', '더 보기 메뉴 항목.', [['기본', item]], [['메뉴 항목', '높이 48.dp, 아이콘 20.dp']]) };
