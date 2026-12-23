import type { Meta, StoryObj } from '@storybook/react';
import { DatePickerDialog, MonthNav, MonthRow, Weekdays } from '../components/Extras';
import { Page, Section, Specs, phone, row } from './Layout';

const meta: Meta = { title: 'Components/Date Picker' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Date Picker" desc="날짜 고르기 창과 그 조각.">
      <Section title="조각" hint="Month Nav / Month Row / Weekdays"><div style={phone}><MonthNav /><MonthRow /><Weekdays /></div></Section>
      <Section title="창" hint="일 고르기 / 연도 고르기"><div style={row}><DatePickerDialog /><DatePickerDialog years /></div></Section>
      <Specs items={[['창', '너비 328.dp, 모서리 24.dp'], ['날짜 칸', '40.dp 원, 선택 #047857'], ['연도 칸', '80 × 40.dp']]} />
    </Page>
  ),
};
