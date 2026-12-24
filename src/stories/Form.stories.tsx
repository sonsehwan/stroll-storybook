import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { AgreeRow, PeriodNav, Rating, SearchBar, SearchField, SearchPill, Textarea, ToggleRow } from '../components/Extras';
import { Page, Section, Specs, phone } from './Layout';

function Toggle() {
  const [on, setOn] = useState(true);
  return <ToggleRow on={on} onClick={() => setOn(!on)} />;
}
function Stars() {
  const [v, setV] = useState(4);
  return <Rating large value={v} onChange={setV} />;
}

const meta: Meta = { title: 'Components/Form' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Form" desc="검색, 긴 글 입력, 날짜, 설정 행, 별점.">
      <Section title="검색" hint="Search Field / Bar / Pill"><div style={phone}><SearchField /><SearchBar /><SearchPill /></div></Section>
      <Section title="긴 글" hint="Textarea"><div style={phone}><Textarea defaultValue="작은 엽서랑 문구가 많아요. 산책하다 들르기 딱 좋은 크기" /></div></Section>
      <Section title="기간" hint="Date Field / Period Nav"><div style={phone}><PeriodNav label="12월 7일~13일" /><PeriodNav /></div></Section>
      <Section title="설정 행" hint="Toggle Row / Agree Row"><div style={phone}><Toggle /><AgreeRow>서비스 이용약관</AgreeRow></div></Section>
      <Section title="별점" hint="Rating / Rating Large (눌러 보기)"><div style={phone}><Rating value={4} /><Stars /></div></Section>
      <Specs items={[
        ['검색 칸', '높이 48.dp, 모서리 12.dp, 배경 #f7f8fa'],
        ['긴 글', '높이 144.dp, 모서리 12.dp, 여백 16 × 12.dp'],
        ['별점', '14.dp / 40.dp. 고름 #b45309, 안 고름 #e5e8ec'],
      ]} />
    </Page>
  ),
};
