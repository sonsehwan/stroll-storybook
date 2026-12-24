import type { Meta, StoryObj } from '@storybook/react';
import { Snackbar } from '../components/Extras';
import { compare, one } from './Layout';

const undo = <Snackbar />;
const plain = <Snackbar undo={false}>프로필 사진을 바꿨어요</Snackbar>;

const meta: Meta = { title: 'Components/Snackbar' };
export default meta;

export const Default: StoryObj = one(undo);
export const NoAction: StoryObj = { name: '버튼 없음', ...one(plain) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Snackbar', '지운 뒤 되돌릴 기회를 주는 알림.', [['되돌리기', undo], ['버튼 없음', plain]], [['스낵바', '높이 48.dp, 모서리 12.dp']]),
};
