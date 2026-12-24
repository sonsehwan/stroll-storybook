import type { Meta, StoryObj } from '@storybook/react';
import { Banner, Dialog, Sheet, Toast } from '../components/Composites';
import { Button } from '../components/Button';
import { InputDialog, Snackbar, SwipeRow } from '../components/Extras';
import { Page, Section, Specs, phone, row } from './Layout';

const meta: Meta = { title: 'Components/Feedback' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Feedback" desc="배너, 토스트, 확인 창, 하단 시트.">
      <Section title="배너" hint="warning / info">
        <div style={phone}>
          <Banner tone="warning">지금 돌아가야 7:40까지 도착해요</Banner>
          <Banner tone="info">지금 돌아가야 7:40까지 도착해요</Banner>
        </div>
      </Section>
      <Section title="토스트" hint="Toast"><div style={phone}><Toast>로그인하지 못했어요. 다시 시도해 주세요</Toast></div></Section>
      <Section title="확인 창" hint="기본 / 위험">
        <div style={row}>
          <Dialog title="산책을 끝낼까요?" body="기록은 저장되고 완료 화면으로 넘어가요" confirm="끝내기" />
          <Dialog title="탈퇴할까요?" body="산책 기록, 핀, 리뷰, 게시물이 모두 지워지고 되돌릴 수 없어요" confirm="탈퇴하기" danger />
        </div>
      </Section>
      <Section title="입력 창" hint="Dialog"><InputDialog /></Section>
      <Section title="스낵바 · 밀어서 지우기" hint="Snackbar / Swipe Row (옆으로 밀기)"><div style={phone}><Snackbar /><Snackbar undo={false}>프로필 사진을 바꿨어요</Snackbar><SwipeRow /></div></Section>
      <Section title="하단 시트" hint="손잡이 + 본문">
        <div style={phone}><Sheet title="얼마나 걸을까요?"><Button>코스 만들기</Button></Sheet></div>
      </Section>
      <Specs items={[
        ['배너', '모서리 16.dp, 여백 16 × 12.dp, 아이콘 20.dp'],
        ['토스트', '배경 #111111, 모서리 24.dp, 16.sp'],
        ['확인 창', '너비 328.dp, 모서리 24.dp, 여백 24.dp'],
        ['시트', '위 모서리 24.dp, 손잡이 36 × 4.dp'],
      ]} />
    </Page>
  ),
};
