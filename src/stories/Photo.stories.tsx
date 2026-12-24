import type { Meta, StoryObj } from '@storybook/react';
import { PhotoAdd, PhotoThumb } from '../components/Composites';
import { compare, inline, one } from './Layout';

const thumb = inline(<PhotoThumb />);
const add = inline(<PhotoAdd count={0} />);

const meta: Meta = { title: 'Components/Photo' };
export default meta;

export const Default: StoryObj = one(thumb);
export const Add: StoryObj = { name: '추가', ...one(add) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Photo', '사진 칸.', [['썸네일', thumb], ['추가', add]], [['사진 칸', '72.dp, 모서리 6.dp']]),
};
