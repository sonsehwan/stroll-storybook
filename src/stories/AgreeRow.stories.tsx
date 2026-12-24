import type { Meta, StoryObj } from '@storybook/react';
import { AgreeRow } from '../components/Extras';
import { compare, one } from './Layout';

const agree = <AgreeRow>서비스 이용약관</AgreeRow>;

const meta: Meta = { title: 'Components/Agree Row' };
export default meta;

export const Default: StoryObj = one(agree);
export const States: StoryObj = { name: '상태별 비교', ...compare('Agree Row', '약관 동의 행 (0-4).', [['기본', agree]]) };
