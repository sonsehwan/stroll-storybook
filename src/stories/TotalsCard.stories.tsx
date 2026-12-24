import type { Meta, StoryObj } from '@storybook/react';
import { TotalsCard } from '../components/Composites';
import { compare, one } from './Layout';

const meta: Meta = { title: 'Components/Totals Card' };
export default meta;

export const Default: StoryObj = one(<TotalsCard />);
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Totals Card', '내 산책 합계 (8-1).', [['기본', <TotalsCard />]], [['합계 카드', '배경 #f7f8fa, 여백 20 × 16.dp, 숫자 24.sp']]),
};
