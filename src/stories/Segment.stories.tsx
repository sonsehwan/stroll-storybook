import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { ViewToggle } from '../components/Extras';
import { compare, inline, one } from './Layout';

function Demo({ items, full }: { items: string[]; full?: boolean }) {
  const [on, setOn] = useState(items[0]);
  return <ViewToggle items={items} active={on} onChange={setOn} full={full} />;
}
const map = inline(<Demo items={['겹쳐 보기', '계획', '실제']} />);
const list = inline(<Demo items={['산책 기록', '저장한 코스']} />);
const period = inline(<Demo items={['주', '월', '연', '직접']} />);
const wide = <Demo items={['달력', '통계']} full />;

const meta: Meta = { title: 'Primitives/Segment' };
export default meta;

export const Default: StoryObj = one(map);
export const Records: StoryObj = { name: '내 산책', ...one(list) };
export const Period: StoryObj = { name: '기간', ...one(period) };
export const Full: StoryObj = { name: '가득 채움', ...one(wide) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Segment', '여럿 중 하나를 고르는 전환.', [['지도 보기', map], ['내 산책', list], ['기간', period], ['가득 채움', wide]], [
    ['전환', '안쪽 40.dp, 바깥 여백 4.dp, 선택 #047857'],
  ]),
};
