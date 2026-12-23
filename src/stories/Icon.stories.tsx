import type { Meta, StoryObj } from '@storybook/react';
import { Icon, icons, type IconName } from '../components/Icon';
import { Page, Section, card, code, grid } from './Layout';

const meta: Meta = { title: 'Primitives/Icon' };
export default meta;

export const All: StoryObj = {
  name: '전체',
  render: () => (
    <Page title="Icon" desc="Figma에서 쓰는 Lucide 아이콘. Compose에서도 같은 Lucide 이름의 벡터를 쓴다.">
      <Section title="아이콘" hint="24dp, 선 2">
        <div style={grid('9rem')}>
          {(Object.keys(icons) as IconName[]).map((n) => (
            <div key={n} style={{ ...card, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: 16 }}>
              <Icon name={n} />
              <code style={code}>{n}</code>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};
