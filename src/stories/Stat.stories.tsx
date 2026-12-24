import type { Meta, StoryObj } from '@storybook/react';
import { Stat } from '../components/Composites';
import { compare, inline, one } from './Layout';

const large = inline(<Stat value="18" unit="분" label="남은 시간" />);
const small = inline(<Stat small value="12" unit="번" label="총 산책" />);

const meta: Meta = { title: 'Components/Stat' };
export default meta;

export const Default: StoryObj = one(large);
export const Small: StoryObj = { name: '작게', ...one(small) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Stat', '기록 숫자.', [['기본', large], ['작게', small]], [['기록 숫자', '숫자 40.sp Bold(tabular), 단위 20.sp, 설명 16.sp']]),
};
