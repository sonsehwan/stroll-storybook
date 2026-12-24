import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { ToggleRow } from '../components/Extras';
import { compare, one } from './Layout';

function Demo({ initial }: { initial: boolean }) {
  const [on, setOn] = useState(initial);
  return <ToggleRow on={on} onClick={() => setOn(!on)} />;
}

const meta: Meta = { title: 'Components/Toggle Row' };
export default meta;

export const Default: StoryObj = one(<Demo initial />);
export const Off: StoryObj = { name: '끔', ...one(<Demo initial={false} />) };
export const States: StoryObj = {
  name: '상태별 비교',
  ...compare('Toggle Row', '설정 행 (1-3).', [['켬', <Demo initial />], ['끔', <Demo initial={false} />]]),
};
