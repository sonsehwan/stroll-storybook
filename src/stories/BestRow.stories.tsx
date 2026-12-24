import type { Meta, StoryObj } from '@storybook/react';
import { BestRow } from '../components/Extras';
import { compare, one } from './Layout';

const meta: Meta = { title: 'Components/Best Row' };
export default meta;

export const Default: StoryObj = one(<BestRow />);
export const States: StoryObj = { name: '상태별 비교', ...compare('Best Row', '최고 기록 행 (8-13).', [['기본', <BestRow />]]) };
