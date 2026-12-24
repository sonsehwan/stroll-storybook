import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Rating } from '../components/Extras';
import { compare, inline, one } from './Layout';

function Stars() {
  const [v, setV] = useState(4);
  return <Rating large value={v} onChange={setV} />;
}
const small = inline(<Rating value={4} />);
const large = inline(<Stars />);

const meta: Meta = { title: 'Components/Rating' };
export default meta;

export const Default: StoryObj = one(small);
export const Large: StoryObj = { name: '크게 (눌러 보기)', ...one(large) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Rating', '별점.', [['작게', small], ['크게', large]], [['별점', '14.dp / 40.dp. 고름 #b45309, 안 고름 #e5e8ec']]),
};
