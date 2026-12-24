import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Chip } from '../components/Chip';
import { compare, inline, one } from './Layout';

function Demo() {
  const [on, setOn] = useState('30분');
  return <>{['30분', '1시간', '직접'].map((t) => <Chip key={t} selected={on === t} onClick={() => setOn(t)}>{t}</Chip>)}</>;
}
const plain = inline(<Chip>카페</Chip>);
const selected = inline(<Chip selected>소품샵</Chip>);
const group = inline(<Demo />);

const meta: Meta = { title: 'Primitives/Chip' };
export default meta;

export const Default: StoryObj = one(plain);
export const Selected: StoryObj = { name: '선택', ...one(selected) };
export const Group: StoryObj = { name: '눌러 보기', ...one(group) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Chip', '시간, 장소 종류를 고르는 칩.', [['기본', plain], ['선택', selected], ['하나만 선택', group]], [
    ['여백', 'PaddingValues(horizontal = 12.dp, vertical = 8.dp)'],
    ['모서리', 'RoundedCornerShape(6.dp)'],
    ['글자', '16.sp / Medium (선택 Bold)'],
    ['색', '기본 #e3f7ef·#047857, 선택 #047857·#ffffff'],
    ['누르는 영역', '최소 48.dp'],
  ]),
};
