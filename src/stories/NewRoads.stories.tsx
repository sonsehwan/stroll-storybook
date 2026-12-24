import type { Meta, StoryObj } from '@storybook/react';
import { NewRoads } from '../components/Extras';
import { compare, one } from './Layout';

const meta: Meta = { title: 'Components/New Roads' };
export default meta;

export const Default: StoryObj = one(<NewRoads />);
export const States: StoryObj = { name: '상태별 비교', ...compare('New Roads', '새로 걸은 길 (5-1, 8-3).', [['기본', <NewRoads />]]) };
