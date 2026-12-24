import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../components/Button';
import { DisabledButton } from '../components/Extras';
import { Page, Section, card, code, grid, one, value } from './Layout';

const kinds = [
  ['주요', 'primary', false],
  ['보조', 'secondary', false],
  ['위험', 'danger', false],
  ['산책 중 · 주요', 'primary', true],
  ['산책 중 · 보조', 'secondary', true],
] as const;

const specs = [
  ['높이', '56.dp / 64.dp (창·패널, 산책 중)'],
  ['모서리', 'RoundedCornerShape(16.dp). 지도 위에 떠 있으면 CircleShape'],
  ['글자', '16.sp / Bold (산책 중 18.sp)'],
  ['색', 'primary #047857, 눌림 #065f46, danger #dc2626, 눌림 #991b1b'],
  ['비활성', 'alpha 0.4f'],
];

const meta: Meta = { title: 'Primitives/Button' };
export default meta;

export const Default: StoryObj = one(<Button>코스 만들기</Button>);
export const Secondary: StoryObj = { name: '보조', ...one(<Button variant="secondary">공유</Button>) };
export const Danger: StoryObj = { name: '위험', ...one(<Button large variant="danger">탈퇴하기</Button>) };
export const Walk: StoryObj = { name: '산책 중 · 주요', ...one(<Button walk>지금 돌아가기</Button>) };
export const WalkSecondary: StoryObj = { name: '산책 중 · 보조', ...one(<Button walk variant="secondary">코스 계속 걷기</Button>) };
export const Large: StoryObj = { name: '크게 (64)', ...one(<Button large>저장</Button>) };
export const Disabled: StoryObj = { name: '비활성', ...one(<DisabledButton>리뷰 쓰기</DisabledButton>) };

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Button" desc="주요·보조·위험 버튼과 산책 중 버튼을 상태별로 비교한다.">
      {kinds.map(([title, variant, walk]) => (
        <Section key={title} title={title} hint={`variant="${variant}"${walk ? ' walk' : ''}`}>
          <div style={grid('15rem')}>
            {(['기본', '눌림', '비활성'] as const).map((s) => (
              <div key={s} style={{ ...card, padding: 16 }}>
                <Button variant={variant} walk={walk} pressed={s === '눌림'} disabled={s === '비활성'}>코스 만들기</Button>
                <div style={{ ...value, marginTop: 8 }}>{s}</div>
              </div>
            ))}
          </div>
        </Section>
      ))}
      <Section title="크기" hint="large (창·패널 안)">
        <div style={{ ...grid('15rem'), gridTemplateColumns: 'repeat(2, 15rem)', justifyContent: 'center', alignItems: 'end' }}>
          <Button>56</Button>
          <Button large>64</Button>
        </div>
      </Section>
      <Section title="Compose로 옮길 값" hint="1px = 1dp">
        <div>
          {specs.map(([k, v]) => (
            <div key={k} style={{ display: 'grid', gridTemplateColumns: '8rem 1fr', padding: '8px 0' }}>
              <span style={value}>{k}</span>
              <code style={code}>{v}</code>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};
