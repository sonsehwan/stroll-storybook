import type { Meta, StoryObj } from '@storybook/react';
import { PickerButton, TextButton } from '../components/Extras';
import { compare, inline, one } from './Layout';

const plain = inline(<TextButton>취소</TextButton>);
const danger = inline(<TextButton danger>회원 탈퇴</TextButton>);
const picker = inline(<PickerButton>확인</PickerButton>);

const meta: Meta = { title: 'Primitives/Text Button' };
export default meta;

export const Default: StoryObj = one(plain);
export const Danger: StoryObj = { name: '위험', ...one(danger) };
export const Picker: StoryObj = { name: '날짜 창', ...one(picker) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Text Button', '글자만 있는 버튼.', [['기본', plain], ['위험', danger], ['날짜 창', picker]], [['글자 버튼', '높이 48.dp, 16.sp. 위험 #dc2626']]),
};
