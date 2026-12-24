import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { DisabledButton, EndButton, IconButton, NearbyPill, PickerButton, TextButton, ViewToggle } from '../components/Extras';
import { Page, Section, Specs, phone, row } from './Layout';
// 끝내기·인근 가게는 4-x, 전환은 8-x 화면

function Toggle({ items, full }: { items: string[]; full?: boolean }) {
  const [on, setOn] = useState(items[0]);
  return <ViewToggle items={items} active={on} onChange={setOn} full={full} />;
}

const meta: Meta = { title: 'Components/Actions' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Actions" desc="글자 버튼, 알약 버튼, 전환 버튼, 아이콘 버튼.">
      <Section title="글자 버튼" hint="Text Button / Picker Button"><div style={row}><TextButton>취소</TextButton><TextButton danger>회원 탈퇴</TextButton><PickerButton>확인</PickerButton></div></Section>
      <Section title="비활성 버튼" hint="Button/Disabled"><div style={phone}><DisabledButton>리뷰 쓰기</DisabledButton></div></Section>
      <Section title="산책 중" hint="End Button / Nearby Pill"><div style={row}><EndButton /><NearbyPill count={9} /></div></Section>
      <Section title="전환" hint="Segment / View Toggle / Period Toggle"><div style={row}><Toggle items={['겹쳐 보기', '계획', '실제']} /><Toggle items={['산책 기록', '저장한 코스']} /><Toggle items={['주', '월', '연', '직접']} /></div><div style={{ ...phone, marginTop: 8 }}><Toggle items={['달력', '통계']} full /></div></Section>
      <Section title="아이콘 버튼" hint="Icon Button / Edit Name Button"><div style={row}><IconButton icon="more-vertical" label="더 보기" /><IconButton icon="pencil" label="이름 바꾸기" /></div></Section>
      <Specs items={[
        ['글자 버튼', '높이 48.dp, 16.sp. 위험 #dc2626'],
        ['끝내기', '높이 48.dp, CircleShape, 배경 #f7f8fa'],
        ['전환', '안쪽 40.dp, 바깥 여백 4.dp, 선택 #047857'],
        ['아이콘 버튼', '40.dp'],
      ]} />
    </Page>
  ),
};
