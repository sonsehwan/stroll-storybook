import type { Meta, StoryObj } from '@storybook/react';
import { AuthorRow, Avatar, AvatarSmall, CountsRow, ProfilePhoto } from '../components/Extras';
import { Page, Section, Specs, phone, row } from './Layout';

const meta: Meta = { title: 'Components/Profile' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Profile" desc="프로필 사진과 작성자 행.">
      <Section title="아바타" hint="Avatar / Avatar Small"><div style={row}><Avatar /><AvatarSmall /></div></Section>
      <Section title="프로필 사진" hint="Profile Photo"><div style={phone}><ProfilePhoto /></div></Section>
      <Section title="작성자" hint="Author Row / 내 게시물"><div style={phone}><AuthorRow /><AuthorRow mine /></div></Section>
      <Section title="숫자 행" hint="Counts Row"><CountsRow /></Section>
      <Specs items={[['아바타', '88.dp(배지 32.dp) / 36.dp'], ['작성자 행', '높이 40.dp, 사진 28.dp']]} />
    </Page>
  ),
};
