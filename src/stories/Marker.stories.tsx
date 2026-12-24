import type { Meta, StoryObj } from '@storybook/react';
import { LocationMarker, Marker, Pin, places, type PlaceKind } from '../components/Primitives';
import { compare, inline, one } from './Layout';

const kinds = Object.keys(places) as PlaceKind[];
const [small, large, selected] = (['small', 'large', 'selected'] as const).map((size) =>
  inline(kinds.map((k) => <Marker key={k} kind={k} size={size} />)),
);
const pins = inline(<><Pin kind="photo" /><Pin kind="memo" /></>);
const location = inline(<LocationMarker />);

const meta: Meta = { title: 'Primitives/Marker' };
export default meta;

export const Default: StoryObj = one(large);
export const Small: StoryObj = { name: '작게', ...one(small) };
export const Selected: StoryObj = { name: '선택', ...one(selected) };
export const Pins: StoryObj = { name: '핀', ...one(pins) };
export const Location: StoryObj = { name: '내 위치', ...one(location) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Marker', '지도 위 마커. 색과 아이콘을 함께 써서 구분한다.', [['작게', small], ['기본', large], ['선택', selected], ['핀', pins], ['내 위치', location]], [
    ['마커', '24 / 32 / 44.dp, 아이콘 14 / 18 / 24.dp, 흰 테두리 2.dp'],
    ['색', 'cafe #92400e, food #ea580c, museum #7c3aed, shop #db2777'],
    ['핀', '28.dp, 테두리 2.dp #2563eb'],
    ['내 위치', '바깥 40.dp(12%), 원 28.dp + 흰 테두리 3.dp'],
  ]),
};
