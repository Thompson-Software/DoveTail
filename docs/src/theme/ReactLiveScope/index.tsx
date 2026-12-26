import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import * as dovetail from '@dovetail/ui';
import * as blocks from '@dovetail/blocks';
import * as templates from '@dovetail/templates';
import * as icons from '@dovetail/icons';
import {
  ArrowRight,
  Bell,
  Bot,
  CalendarClock,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  Heart,
  Hexagon,
  Home,
  LoaderCircle,
  Mail,
  Mic,
  Paperclip,
  Plus,
  Search,
  Send,
  Settings,
  Sparkles,
  Star,
  Sun,
  Moon,
  Trash2,
  Triangle,
  User,
  X,
  Zap,
} from 'lucide-react';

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
  '@docusaurus/useBaseUrl': {default: useBaseUrl},
  react: React,
};

const requireShim = (id: string) => {
  if (id in modules) return modules[id];
  throw new Error(`Live playground cannot resolve import "${id}"`);
};

// A curated handful of lucide icons for demo chrome (trailing icons, avatars,
// demo toolbars). Component internals import their own icons directly — this
// set exists so playground snippets can too.
const lucideScope = {
  ArrowRight,
  Bell,
  Bot,
  CalendarClock,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  Heart,
  Hexagon,
  Home,
  LoaderCircle,
  Mail,
  Mic,
  Paperclip,
  Plus,
  Search,
  Send,
  Settings,
  Sparkles,
  Star,
  Sun,
  Moon,
  Trash2,
  Triangle,
  User,
  X,
  Zap,
};

const ReactLiveScope = {
  React,
  ...React,
  require: requireShim,
  useBaseUrl,
  UI: dovetail,
  Blocks: blocks,
  Templates: templates,
  ...dovetail,
  ...blocks,
  ...icons,
  ...lucideScope,
};

export default ReactLiveScope;
