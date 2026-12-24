import type { Meta, StoryObj } from '@storybook/react';
import { ArrivalPanel } from '../components/Extras';
import { compare, one } from './Layout';

const meta: Meta = { title: 'Components/Arrival Panel' };
export default meta;

export const Default: StoryObj = one(<ArrivalPanel />);
export const Laps: StoryObj = { name: 'N바퀴', ...one(<ArrivalPanel laps />) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Arrival Panel', '도착 확인 (4-15 / 4-19).', [['기본', <ArrivalPanel />], ['N바퀴', <ArrivalPanel laps />]], [['버튼', '높이 64.dp, 모서리 16.dp']]),
};
