import type { Meta, StoryObj } from '@storybook/react';
import { AuthorRow, CountsRow } from '../components/Extras';
import { compare, one } from './Layout';

const other = <AuthorRow />;
const mine = <AuthorRow mine />;
const counts = <CountsRow />;

const meta: Meta = { title: 'Components/Author Row' };
export default meta;

export const Default: StoryObj = one(other);
export const Mine: StoryObj = { name: '내 게시물', ...one(mine) };
export const Counts: StoryObj = { name: '숫자 행', ...one(counts) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Author Row', '게시물 상세의 작성자 (7-x).', [['남의 게시물', other], ['내 게시물', mine], ['숫자 행', counts]], [['작성자 행', '높이 40.dp, 사진 28.dp']]),
};
