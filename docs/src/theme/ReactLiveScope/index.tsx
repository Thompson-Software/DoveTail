import React from 'react';
import * as dovetail from '@dovetail/ui';

// Scope shared by every ````jsx live playground. @dovetail/ui exports are
// spread in by name so demos can render <Button> etc. without an import
// statement (react-live inlines code as `return (...)`, where import
// declarations are invalid). The Playground transform strips import lines
// before evaluation, and `require` is shimmed so imports still resolve if a
// playground uses noInline/render() mode.
const requireShim = (id: string) => {
  if (id === '@dovetail/ui') return dovetail;
  if (id === 'react') return React;
  throw new Error(`Live playground cannot resolve import "${id}"`);
};

const ReactLiveScope = {
  React,
  ...React,
  require: requireShim,
  UI: dovetail,
  ...dovetail,
};

export default ReactLiveScope;
