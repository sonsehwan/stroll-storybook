import type { Meta, StoryObj } from '@storybook/react';
import { Avatar, AvatarSmall, ProfilePhoto } from '../components/Extras';
import { compare, inline, one } from './Layout';

const large = inline(<Avatar />);
const small = inline(<AvatarSmall />);
const photo = <ProfilePhoto />;

const meta: Meta = { title: 'Components/Avatar' };
export default meta;

export const Default: StoryObj = one(large);
export const Small: StoryObj = { name: '작게', ...one(small) };
export const Edit: StoryObj = { name: '프로필 사진', ...one(photo) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Avatar', '프로필 사진.', [['기본', large], ['작게', small], ['바꾸기', photo]], [['아바타', '88.dp(배지 32.dp) / 36.dp']]),
};
