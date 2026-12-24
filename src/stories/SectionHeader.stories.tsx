import type { Meta, StoryObj } from '@storybook/react';
import { SectionHeader } from '../components/Extras';
import { compare, one } from './Layout';

const header = <SectionHeader title="내 최고 기록" scope="전체 기간" />;

const meta: Meta = { title: 'Components/Section Header' };
export default meta;

export const Default: StoryObj = one(header);
export const States: StoryObj = { name: '상태별 비교', ...compare('Section Header', '구역 제목.', [['기본', header]], [['제목', '18.sp Bold']]) };
