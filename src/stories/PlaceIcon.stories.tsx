import type { Meta, StoryObj } from '@storybook/react';
import { PlaceIcon, places, type PlaceKind } from '../components/Primitives';
import { compare, inline, one } from './Layout';

// inline()에 map 결과를 바로 넘기면 docgen이 컴포넌트로 잘못 알아서 fragment로 감싼다
const kinds = inline(<>{(Object.keys(places) as PlaceKind[]).map((k) => <PlaceIcon key={k} kind={k} />)}</>);
const brand = inline(<PlaceIcon kind="brand" />);
const warning = inline(<PlaceIcon kind="warning" />);

const meta: Meta = { title: 'Primitives/Place Icon' };
export default meta;

export const Default: StoryObj = one(kinds);
export const Brand: StoryObj = one(brand);
export const Warning: StoryObj = one(warning);
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Place Icon', '목록 행과 빈 화면의 장소 아이콘.', [['장소 종류', kinds], ['Brand', brand], ['Warning', warning]], [['장소 아이콘', '48.dp 원, 아이콘 24.dp']]),
};
