import type { Meta, StoryObj } from '@storybook/react';
import { ConditionSummary } from '../components/Extras';
import { compare, inline, one } from './Layout';

const pill = inline(<ConditionSummary />);

const meta: Meta = { title: 'Components/Condition Summary' };
export default meta;

export const Default: StoryObj = one(pill);
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Condition Summary', '코스 후보 화면 위 조건 요약 (2-x).', [['기본', pill]], [['알약', '여백 14 × 8.dp, 14.sp, 그림자']]),
};
