import type { Meta, StoryObj } from '@storybook/react';
import { Banner } from '../components/Composites';
import { compare, one } from './Layout';

const warning = <Banner tone="warning">지금 돌아가야 7:40까지 도착해요</Banner>;
const info = <Banner tone="info">아직 저장하지 못했어요 · 인터넷에 연결되면 자동으로 올려요</Banner>;

const meta: Meta = { title: 'Components/Banner' };
export default meta;

export const Default: StoryObj = one(warning);
export const Info: StoryObj = one(info);
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Banner', '지도 위 경고와 안내.', [['Warning', warning], ['Info', info]], [
    ['배너', '모서리 16.dp, 여백 16 × 12.dp, 아이콘 20.dp'],
  ]),
};
