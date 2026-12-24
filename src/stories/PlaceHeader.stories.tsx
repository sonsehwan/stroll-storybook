import type { Meta, StoryObj } from '@storybook/react';
import { PlaceHeader, Summary } from '../components/Extras';
import { compare, one } from './Layout';

const header = <PlaceHeader />;
const place = <Summary />;
const month = <Summary title="11월" meta="12번 · 걸어본 길 9.6km" />;

const meta: Meta = { title: 'Components/Place Header' };
export default meta;

export const Default: StoryObj = one(header);
export const PlaceSummary: StoryObj = { name: '장소 요약', ...one(place) };
export const MonthSummary: StoryObj = { name: '기간 요약', ...one(month) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Place Header', '장소 머리와 요약.', [['머리', header], ['장소 요약', place], ['기간 요약', month]]),
};
