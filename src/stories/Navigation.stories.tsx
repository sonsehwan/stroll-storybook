import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { TabBar, TopBar } from '../components/Composites';
import { Page, Section, Specs, phone } from './Layout';

function Tabs() {
  const [on, setOn] = useState('홈');
  return <TabBar active={on} onChange={setOn} />;
}

const meta: Meta = { title: 'Components/Navigation' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Navigation" desc="상단바와 하단 탭. 산책 중에는 탭을 숨긴다.">
      <Section title="상단바" hint="뒤로가기 보임 / 숨김 / 긴 제목">
        <div style={phone}>
          <TopBar title="화면 제목" />
          <TopBar title="화면 제목" back={false} />
          <TopBar title="길어서 한 줄에 다 들어가지 않는 화면 제목" />
        </div>
      </Section>
      <Section title="하단 탭" hint="눌러 보기"><div style={phone}><Tabs /></div></Section>
      <Specs items={[
        ['상단바', '높이 56.dp, 뒤로가기 자리 48.dp, 제목 24.sp Bold'],
        ['하단 탭', '높이 64.dp, 아이콘 24.dp, 라벨 12.sp'],
        ['탭 색', '선택 #047857 Bold, 미선택 #6b7280'],
      ]} />
    </Page>
  ),
};
