import type { Meta, StoryObj } from '@storybook/react';
import { TopBar } from '../components/Composites';
import { compare, one } from './Layout';

const back = <TopBar title="화면 제목" />;
const noBack = <TopBar title="화면 제목" back={false} />;
const long = <TopBar title="길어서 한 줄에 다 들어가지 않는 화면 제목" />;

const meta: Meta = { title: 'Components/Top Bar' };
export default meta;

export const Default: StoryObj = one(back);
export const NoBack: StoryObj = { name: '뒤로가기 숨김', ...one(noBack) };
export const LongTitle: StoryObj = { name: '긴 제목', ...one(long) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Top Bar', '지도 화면이 아닌 화면의 위쪽.', [['뒤로가기', back], ['숨김', noBack], ['긴 제목', long]], [
    ['상단바', '높이 56.dp, 뒤로가기 자리 48.dp, 제목 24.sp Bold'],
  ]),
};
