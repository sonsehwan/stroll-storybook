import type { Meta, StoryObj } from '@storybook/react';
import { SearchBar, SearchField, SearchPill } from '../components/Extras';
import { compare, inline, one } from './Layout';

const field = <SearchField />;
const bar = <SearchBar />;
const pill = inline(<SearchPill />);

const meta: Meta = { title: 'Components/Search' };
export default meta;

export const Default: StoryObj = one(field);
export const Bar: StoryObj = { name: '검색 바', ...one(bar) };
export const Pill: StoryObj = { name: '지도 알약', ...one(pill) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Search', '검색 칸, 검색 바, 지도 위 알약.', [['검색 칸', field], ['검색 바', bar], ['지도 알약', pill]], [['검색 칸', '높이 48.dp, 모서리 12.dp, 배경 #f7f8fa']]),
};
