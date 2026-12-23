import type { Meta, StoryObj } from '@storybook/react';
import { LocationMarker, MapButton, Marker, Pin, PlaceIcon, places, type PlaceKind } from '../components/Primitives';
import { Page, Section, Specs, row } from './Layout';

const kinds = Object.keys(places) as PlaceKind[];

const meta: Meta = { title: 'Primitives/Map' };
export default meta;

export const States: StoryObj = {
  name: '상태별 비교',
  render: () => (
    <Page title="Map" desc="지도 위 마커, 핀, 지도 버튼, 장소 아이콘. 마커는 색과 아이콘을 함께 써서 구분한다.">
      {(['small', 'large', 'selected'] as const).map((size) => (
        <Section key={size} title={`마커 · ${size}`} hint="cafe / food / museum / shop">
          <div style={row}>{kinds.map((k) => <Marker key={k} kind={k} size={size} />)}</div>
        </Section>
      ))}
      <Section title="핀 · 내 위치" hint="photo / memo / location"><div style={row}><Pin kind="photo" /><Pin kind="memo" /><LocationMarker /></div></Section>
      <Section title="지도 버튼" hint="기본 48 / 산책 중 64"><div style={row}><MapButton label="내 위치" /><MapButton walk label="내 위치" /></div></Section>
      <Section title="장소 아이콘" hint="목록 행, 빈 화면">
        <div style={row}>{[...kinds, 'brand' as const, 'warning' as const].map((k) => <PlaceIcon key={k} kind={k} />)}</div>
      </Section>
      <Specs items={[
        ['마커', '24 / 32 / 44.dp, 아이콘 14 / 18 / 24.dp, 흰 테두리 2.dp'],
        ['색', 'cafe #92400e, food #ea580c, museum #7c3aed, shop #db2777'],
        ['핀', '28.dp, 테두리 2.dp #2563eb'],
        ['내 위치', '바깥 40.dp(12%), 원 28.dp + 흰 테두리 3.dp'],
        ['지도 버튼', '48.dp / 64.dp CircleShape, 그림자'],
      ]} />
    </Page>
  ),
};
