import type { Meta, StoryObj } from '@storybook/react';
import { DatePickerDialog } from '../components/Extras';
import { compare, one } from './Layout';

const days = <DatePickerDialog />;
const years = <DatePickerDialog years />;

const meta: Meta = { title: 'Components/Date Picker' };
export default meta;

export const Default: StoryObj = one(days);
export const Years: StoryObj = { name: '연도 고르기', ...one(years) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Date Picker', '날짜 고르기 창 (8-16 ~ 8-18).', [['일 고르기', days], ['연도 고르기', years]], [
    ['창', '너비 328.dp, 모서리 24.dp'], ['날짜 칸', '40.dp 원, 선택 #047857'], ['연도 칸', '80 × 40.dp'],
  ]),
};
