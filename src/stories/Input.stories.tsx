import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '../components/Primitives';
import { compare, one } from './Layout';

const empty = <Input placeholder="점심 먹고 한 바퀴" aria-label="코스 이름" />;
const filled = <Input defaultValue="산책하는 고양이" aria-label="닉네임" />;
const invalid = <Input invalid defaultValue="산책하는 고양이" aria-label="닉네임 오류" />;
const disabled = <Input disabled placeholder="비활성" aria-label="비활성 칸" />;

const meta: Meta = { title: 'Primitives/Input' };
export default meta;

export const Default: StoryObj = one(empty);
export const Filled: StoryObj = { name: '입력됨', ...one(filled) };
export const Invalid: StoryObj = { name: '오류', ...one(invalid) };
export const Disabled: StoryObj = { name: '비활성', ...one(disabled) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Input', '입력 칸. 눌러 보면 포커스.', [['기본', empty], ['입력됨', filled], ['오류', invalid], ['비활성', disabled]], [
    ['입력 칸', '높이 48.dp, 모서리 12.dp, 좌우 12.dp, 16.sp'],
    ['입력 테두리', '1.dp. 포커스 #047857, 오류 #dc2626'],
  ]),
};
