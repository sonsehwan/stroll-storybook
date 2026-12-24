import type { Meta, StoryObj } from '@storybook/react';
import { MonthNav, MonthRow, Weekdays } from '../components/Extras';
import { compare, one } from './Layout';

const meta: Meta = { title: 'Components/Month Header' };
export default meta;

export const Default: StoryObj = { name: 'Month Nav', ...one(<MonthNav />) };
export const Row: StoryObj = { name: 'Month Row', ...one(<MonthRow />) };
export const Days: StoryObj = { name: 'Weekdays', ...one(<Weekdays />) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Month Header', '달력과 날짜 창의 머리.', [['Month Nav', <MonthNav />], ['Month Row', <MonthRow />], ['Weekdays', <Weekdays />]]),
};
