import type { Meta, StoryObj } from '@storybook/react';
import { Legend } from '../components/Extras';
import { compare, one } from './Layout';

const meta: Meta = { title: 'Components/Legend' };
export default meta;

export const Default: StoryObj = one(<Legend />);
export const States: StoryObj = { name: '상태별 비교', ...compare('Legend', '달력 범례 (8-10 ~ 8-12).', [['세 단계', <Legend />]], [['범례', '칸 12.dp, 모서리 3.dp, 12.sp']]) };
