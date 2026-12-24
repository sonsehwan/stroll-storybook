import type { Meta, StoryObj } from '@storybook/react';
import { Dialog } from '../components/Composites';
import { InputDialog } from '../components/Extras';
import { compare, one } from './Layout';

const confirm = <Dialog title="산책을 끝낼까요?" body="기록은 저장되고 완료 화면으로 넘어가요" confirm="끝내기" />;
const danger = <Dialog title="탈퇴할까요?" body="산책 기록, 핀, 리뷰, 게시물이 모두 지워지고 되돌릴 수 없어요" confirm="탈퇴하기" danger />;
const input = <InputDialog />;

const meta: Meta = { title: 'Components/Dialog' };
export default meta;

export const Default: StoryObj = one(confirm);
export const Danger: StoryObj = { name: '위험', ...one(danger) };
export const WithInput: StoryObj = { name: '입력', ...one(input) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Dialog', '확인 창과 입력 창.', [['기본', confirm], ['위험', danger], ['입력', input]], [
    ['확인 창', '너비 328.dp, 모서리 24.dp, 여백 24.dp, 버튼 64.dp'],
  ]),
};
