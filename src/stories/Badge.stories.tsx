import type { Meta, StoryObj } from '@storybook/react';
import { NewBadge } from '../components/Primitives';
import { compare, inline, one } from './Layout';

const badge = inline(<NewBadge />);

const meta: Meta = { title: 'Primitives/Badge' };
export default meta;

export const Default: StoryObj = one(badge);
export const States: StoryObj = { name: '상태별 비교', ...compare('Badge', '새로 생김 배지.', [['기본', badge]], [['배지', '20.dp CircleShape, 흰 테두리 2.dp, 12.sp Bold']]) };
