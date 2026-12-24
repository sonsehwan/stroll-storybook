import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Switch } from '../components/Primitives';
import { compare, inline, one } from './Layout';

function Demo({ initial }: { initial: boolean }) {
  const [on, setOn] = useState(initial);
  return <Switch on={on} label="구경하기" onClick={() => setOn(!on)} />;
}
const on = inline(<Demo initial />);
const off = inline(<Demo initial={false} />);

const meta: Meta = { title: 'Primitives/Switch' };
export default meta;

export const Default: StoryObj = one(on);
export const Off: StoryObj = { name: '끔', ...one(off) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Switch', '켬/끔 스위치.', [['켬', on], ['끔', off]], [['스위치', '52 × 32.dp, 손잡이 26.dp, 켬 #047857']]),
};
