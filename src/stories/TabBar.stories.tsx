import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { TabBar } from '../components/Composites';
import { compare, one } from './Layout';

function Tabs({ initial = '홈' }: { initial?: string }) {
  const [on, setOn] = useState(initial);
  return <TabBar active={on} onChange={setOn} />;
}
const names = ['홈', '커뮤니티', '내 산책', '마이'];

const meta: Meta = { title: 'Components/Tab Bar' };
export default meta;

export const Default: StoryObj = one(<Tabs />);
export const Community: StoryObj = { name: '커뮤니티', ...one(<Tabs initial="커뮤니티" />) };
export const Walks: StoryObj = { name: '내 산책', ...one(<Tabs initial="내 산책" />) };
export const My: StoryObj = { name: '마이', ...one(<Tabs initial="마이" />) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Tab Bar', '하단 탭. 산책 중에는 숨긴다.', names.map((n) => [n, <Tabs initial={n} />]), [
    ['하단 탭', '높이 64.dp, 아이콘 24.dp, 라벨 12.sp'],
    ['탭 색', '선택 #047857 Bold, 미선택 #6b7280'],
  ]),
};
