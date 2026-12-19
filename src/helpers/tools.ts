import type { FileRouteTypes } from '../router/routeTree.gen';

export type ToolCategory =
  | 'Formatters & Viewers'
  | 'Encoders & Decoders'
  | 'Converters'
  | 'Generators'
  | 'Text & Regex';

export type ToolItem = {
  name: string;
  path: FileRouteTypes['to'];
  icon: string;
  category: ToolCategory;
};

export const TOOL_CATEGORIES: ToolCategory[] = [
  'Formatters & Viewers',
  'Encoders & Decoders',
  'Converters',
  'Generators',
  'Text & Regex',
];

export const TOOLS: ToolItem[] = [
  {
    name: 'JSON Viewer',
    path: '/json-viewer',
    icon: 'bi-braces',
    category: 'Formatters & Viewers',
  },
  {
    name: 'Markdown Viewer',
    path: '/markdown-viewer',
    icon: 'bi-markdown',
    category: 'Formatters & Viewers',
  },
  {
    name: 'Mermaid Viewer',
    path: '/mermaid-viewer',
    icon: 'bi-diagram-3',
    category: 'Formatters & Viewers',
  },
  { name: 'CSV Viewer', path: '/csv-viewer', icon: 'bi-table', category: 'Formatters & Viewers' },
  {
    name: 'Minify / Prettify',
    path: '/minify-prettify',
    icon: 'bi-code-slash',
    category: 'Formatters & Viewers',
  },
  {
    name: 'Text Diff Viewer',
    path: '/text-diff-viewer',
    icon: 'bi-file-diff',
    category: 'Formatters & Viewers',
  },

  {
    name: 'JWT Decoder',
    path: '/jwt-decoder',
    icon: 'bi-shield-lock',
    category: 'Encoders & Decoders',
  },
  {
    name: 'URL Encoder/Decoder',
    path: '/url-encoder-decoder',
    icon: 'bi-link-45deg',
    category: 'Encoders & Decoders',
  },
  {
    name: 'Base64 Image Preview',
    path: '/base64-image-preview',
    icon: 'bi-eye',
    category: 'Encoders & Decoders',
  },
  {
    name: 'Image to Base64',
    path: '/image-to-base64',
    icon: 'bi-image-fill',
    category: 'Encoders & Decoders',
  },
  { name: 'MD5', path: '/md5', icon: 'bi-lock', category: 'Encoders & Decoders' },
  {
    name: 'Query Params Parser',
    path: '/query-params-parser',
    icon: 'bi-question-circle',
    category: 'Encoders & Decoders',
  },

  { name: 'String Converter', path: '/string-converter', icon: 'bi-fonts', category: 'Converters' },
  {
    name: 'Timestamp to Date',
    path: '/timestamp-to-date',
    icon: 'bi-clock',
    category: 'Converters',
  },
  {
    name: 'Color Converter',
    path: '/color-converter',
    icon: 'bi-palette',
    category: 'Converters',
  },
  { name: 'Image Converter', path: '/image-converter', icon: 'bi-image', category: 'Converters' },
  {
    name: 'Image Crop & Resize',
    path: '/image-crop-resize',
    icon: 'bi-crop',
    category: 'Converters',
  },

  { name: 'Text Generator', path: '/text-generator', icon: 'bi-shuffle', category: 'Generators' },
  {
    name: 'Mock Data Generator',
    path: '/mock-data-generator',
    icon: 'bi-database-fill-gear',
    category: 'Generators',
  },
  { name: 'Meta Generator', path: '/meta-generator', icon: 'bi-tags', category: 'Generators' },
  {
    name: 'NPM Script Generator',
    path: '/npm-script',
    icon: 'bi-box-seam',
    category: 'Generators',
  },

  {
    name: 'Word Counter',
    path: '/word-counter',
    icon: 'bi-bar-chart-line',
    category: 'Text & Regex',
  },
  {
    name: 'JavaScript Regex Test',
    path: '/javascript-regex-test',
    icon: 'bi-search',
    category: 'Text & Regex',
  },
  { name: 'Regex Library', path: '/regex-library', icon: 'bi-puzzle', category: 'Text & Regex' },
  { name: 'On Key Down', path: '/on-key-down', icon: 'bi-keyboard', category: 'Text & Regex' },
];
