import React from 'react';
import PlaygroundProvider from '@theme-original/Playground/Provider';
import PlaygroundContainer from '@theme-original/Playground/Container';
import PlaygroundLayout from '@theme-original/Playground/Layout';

// react-live evaluates inline playgrounds as `return (<code>)`, which cannot
// contain import declarations — they fail with a SyntaxError. Imports are
// stripped here for evaluation only: the editor still shows the full snippet
// (so it stays copy-pasteable), and ReactLiveScope provides the imported
// names (@dovetail/ui components, React hooks). The trailing `;` matches the
// stock transformCode behavior.
const IMPORT_RE =
  /^[ \t]*import[\s\S]*?from\s*['"][^'"]+['"];?[ \t]*$|^[ \t]*import\s*['"][^'"]+['"];?[ \t]*$/gm;

const stripImports = (code: string) => `${code.replace(IMPORT_RE, '')};`;

type PlaygroundProps = {
  children?: string;
  transformCode?: (code: string) => string | Promise<string>;
  position?: 'left' | 'right' | 'top' | 'bottom';
  [key: string]: unknown;
};

export default function Playground({
  children,
  transformCode,
  position,
  ...props
}: PlaygroundProps) {
  return (
    <PlaygroundContainer>
      <PlaygroundProvider
        code={children}
        transformCode={transformCode ?? stripImports}
        {...props}>
        <PlaygroundLayout position={position} />
      </PlaygroundProvider>
    </PlaygroundContainer>
  );
}
