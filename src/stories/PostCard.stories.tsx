import type { Meta, StoryObj } from '@storybook/react';
import { PostCard } from '../components/Composites';
import { compare, one } from './Layout';

const course = <PostCard />;
const photo = <PostCard photo />;

const meta: Meta = { title: 'Components/Post Card' };
export default meta;

export const Default: StoryObj = one(course);
export const Photo: StoryObj = { name: '사진', ...one(photo) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Post Card', '커뮤니티 게시물.', [['코스 지도', course], ['사진', photo]], [
    ['게시물', '너비 328.dp, 미디어 높이 246.dp, 모서리 12.dp'],
    ['머리', '높이 52.dp, 프로필 32.dp, 이름 14.sp Bold'],
    ['제목 · 본문', '18.sp Bold · 14.sp'],
  ]),
};
