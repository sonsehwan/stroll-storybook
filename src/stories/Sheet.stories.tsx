import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../components/Button';
import { Sheet } from '../components/Composites';
import { compare, one } from './Layout';

const sheet = <Sheet title="얼마나 걸을까요?"><Button>코스 만들기</Button></Sheet>;

const meta: Meta = { title: 'Components/Sheet' };
export default meta;

export const Default: StoryObj = one(sheet);
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Sheet', '손잡이가 있는 하단 시트.', [['기본', sheet]], [['시트', '위 모서리 24.dp, 손잡이 36 × 4.dp']]),
};
