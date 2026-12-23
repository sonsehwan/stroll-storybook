import type { Meta, StoryObj } from '@storybook/react';
import { PhotoAdd, PhotoThumb, PostCard } from '../components/Composites';
import { Page, Section, Specs, row } from './Layout';

const meta: Meta = { title: 'Components/Post' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Post" desc="커뮤니티 게시물 카드와 사진 칸.">
      <Section title="게시물 카드" hint="Post Media / Course · Photo"><div style={{ ...row, alignItems: 'flex-start' }}><PostCard /><PostCard photo /></div></Section>
      <Section title="사진 칸" hint="썸네일 / 추가"><div style={row}><PhotoThumb /><PhotoAdd count={0} /></div></Section>
      <Specs items={[
        ['게시물', '너비 328.dp, 미디어 높이 246.dp, 모서리 12.dp'],
        ['머리', '높이 52.dp, 프로필 32.dp, 이름 14.sp Bold'],
        ['제목 · 본문', '18.sp Bold · 14.sp'],
        ['사진 칸', '72.dp, 모서리 6.dp'],
      ]} />
    </Page>
  ),
};
