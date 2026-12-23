import type { Preview } from '@storybook/react';
import 'pretendard/dist/web/variable/pretendardvariable.css';
import '../src/tokens/primitives.css';
import '../src/tokens/semantic.css';

const preview: Preview = { parameters: { layout: 'fullscreen', options: { storySort: { order: ['Tokens', 'Primitives', 'Components'] } } } };
export default preview;
