import type { Meta, StoryObj } from '@storybook/react';
import { WalkPanel } from '../components/Extras';
import { compare, one } from './Layout';

const meta: Meta = { title: 'Components/Walk Panel' };
export default meta;

export const Default: StoryObj = one(<WalkPanel />);
export const Laps: StoryObj = { name: 'N바퀴', ...one(<WalkPanel state="lap" />) };
export const Back: StoryObj = { name: '돌아가는 중', ...one(<WalkPanel state="back" />) };
export const More: StoryObj = { name: '더 걷기', ...one(<WalkPanel state="more" />) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Walk Panel', '산책 중 하단 패널 (4-x).', [
    ['다음 들를 곳', <WalkPanel />], ['N바퀴', <WalkPanel state="lap" />], ['돌아가는 중', <WalkPanel state="back" />], ['더 걷기', <WalkPanel state="more" />],
  ], [['패널', '여백 16 × 20.dp(아래 24), 간격 16.dp, 그림자']]),
};
