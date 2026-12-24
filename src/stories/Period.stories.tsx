import type { Meta, StoryObj } from '@storybook/react';
import { DateField, PeriodNav } from '../components/Extras';
import { compare, inline, one } from './Layout';

const label = <PeriodNav label="12월 7일~13일" />;
const range = <PeriodNav />;
const field = inline(<DateField label="시작일" value="2026.11.3" />);

const meta: Meta = { title: 'Components/Period Nav' };
export default meta;

export const Default: StoryObj = one(label);
export const Range: StoryObj = { name: '직접 고르기', ...one(range) };
export const Field: StoryObj = { name: '날짜 칸', ...one(field) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Period Nav', '통계 기간 (8-13 ~ 8-19).', [['주·월·연', label], ['직접 고르기', range], ['날짜 칸', field]], [['날짜 칸', '너비 124.dp, 모서리 12.dp']]),
};
