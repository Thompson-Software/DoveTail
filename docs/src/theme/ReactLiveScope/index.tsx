import React from 'react';
import * as dovetail from '@dovetail/ui';
import * as blocks from '@dovetail/blocks';
import * as templates from '@dovetail/templates';
import * as icons from '@dovetail/icons';

// Scope shared by every ````jsx live playground. @dovetail/ui and
// @dovetail/blocks exports are spread in by name so demos can render
// <Button>, <Hero> etc. without an import statement (react-live inlines
// code as `return (...)`, where import declarations are invalid). The
// Playground transform strips import lines before evaluation, and
// `require` is shimmed so imports still resolve in noInline/render()
// playgrounds.
const modules: Record<string, unknown> = {
  '@dovetail/ui': dovetail,
  '@dovetail/blocks': blocks,
  '@dovetail/templates': templates,
  '@dovetail/icons': icons,
  react: React,
};

const requireShim = (id: string) => {
  if (id in modules) return modules[id];
  throw new Error(`Live playground cannot resolve import "${id}"`);
};

const ReactLiveScope = {
  React,
  ...React,
  require: requireShim,
  UI: dovetail,
  Blocks: blocks,
  Templates: templates,
  ...dovetail,
  ...blocks,
  ...icons,
};

export default ReactLiveScope;
