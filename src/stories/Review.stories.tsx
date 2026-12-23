import type { Meta, StoryObj } from '@storybook/react';
import { Review } from '../components/Extras';
import { Page, Section, Specs, phone } from './Layout';

const meta: Meta = { title: 'Components/Review' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Review" desc="리뷰 네 가지 모양.">
      {([1, 2, 3, 4] as const).map((k) => (
        <Section key={k} title={`Review ${k}`} hint={['사진 3장', '장소별 · 사진', '옆 사진', '장소별 · 글'][k - 1]}>
          <div style={phone}><Review kind={k} /></div>
        </Section>
      ))}
      <Specs items={[['행', '상하 14.dp, 간격 8.dp, 아래 구분선'], ['사진', '72.dp, 간격 8.dp']]} />
    </Page>
  ),
};
