import type { Meta, StoryObj } from '@storybook/react';
import { IconButton } from '../components/Extras';
import { compare, inline, one } from './Layout';

const more = inline(<IconButton icon="more-vertical" label="더 보기" />);
const edit = inline(<IconButton icon="pencil" label="이름 바꾸기" />);

const meta: Meta = { title: 'Primitives/Icon Button' };
export default meta;

export const Default: StoryObj = one(more);
export const Edit: StoryObj = { name: '이름 바꾸기', ...one(edit) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Icon Button', '아이콘만 있는 버튼.', [['더 보기', more], ['이름 바꾸기', edit]], [['아이콘 버튼', '40.dp']]),
};
