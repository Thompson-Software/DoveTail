import React from 'react';
import OriginalPreview from '@theme-original/Playground/Preview';

// Adds a stable hook class around the live preview so custom.css can scope
// the preflight-equivalent reset to the component canvas (the docs site
// deliberately runs without Tailwind preflight — Infima is the site base —
// so UA/Infima typography defaults would otherwise leak into component
// internals: figure margins, blockquote padding, list bullets).
export default function PlaygroundPreview(props: Record<string, unknown>) {
  return (
    <div className="dt-live-canvas">
      <OriginalPreview {...props} />
    </div>
  );
}
