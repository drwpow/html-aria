import type { ARIAAttribute, ARIARole, TagName } from '../types.js';
import { ALL_ROLES, NO_ROLES } from './aria-roles.js';

export const NO_CORRESPONDING_ROLE = undefined;

export interface TagInfo {
  /**
   * Note: this is very likely to be overridden by custom logic! This won’t even
   * apply for half of elements since they are influenced by attribute and
   * Accessibility Tree ancestors.
   */
  defaultRole: ARIARole | undefined;
  /**
   * ⚠️ This is the default set of allowed roles. Many elements have special conditioning
   * that narrow the allowed roles, that’s not easily serializable. That logic can be found
   * in getSupportedRoles().
   */
  supportedRoles: ARIARole[];
  /**
   * If this conflicts with the role’s allowed attributes, this takes precedence.
   */
  supportedAttributesOverride: ARIAAttribute[] | undefined;
  /**
   * If this element doesn’t allow aria-label and related attributes by
   * default (Note: if a `role` is specified, this is ignored!)
   */
  namingProhibited: boolean;
}

/**
 * SVG elements that are always hidden from screenreaders.
 * @see https://www.w3.org/TR/svg-aam-1.0/#include_elements
 */
const SVG_ALWAYS_INACCESSIBLE_ELEMENT: TagInfo = {
  defaultRole: 'none',
  namingProhibited: true,
  supportedAttributesOverride: [],
  supportedRoles: [],
};
/**
 * SVG elements that by default aren’t added to the a11y tree, but MAY be included if certain criteria are met.
 * @see https://www.w3.org/TR/svg-aam-1.0/#include_elements
 */
const SVG_MAYBE_ACCESSIBLE_ELEMENT: TagInfo = {
  defaultRole: 'none', // ⚠️ these elements will get different default roles if they have an accessible name, but they all default to 'none'
  namingProhibited: true,
  supportedAttributesOverride: undefined,
  supportedRoles: ALL_ROLES,
};

// oxlint-disable-next-line sort-keys -- intentional order
export const tags: Record<TagName, TagInfo> = {
  // Main root
  html: {
    defaultRole: 'document',
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: ['document'],
  },

  // Document metadata
  base: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: NO_ROLES,
  },
  head: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: [],
  },
  link: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: [],
  },
  meta: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: [],
  },
  style: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: [],
  },
  title: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: [],
  },

  // Sectioning root
  body: {
    defaultRole: 'generic',
    namingProhibited: true,
    // <body> supports all global + generic aria-* attributes EXCEPT aria-hidden
    supportedAttributesOverride: ['aria-atomic', 'aria-busy', 'aria-controls', 'aria-current', 'aria-describedby', 'aria-description', 'aria-details', 'aria-dropeffect', 'aria-flowto', 'aria-grabbed', 'aria-keyshortcuts', 'aria-live', 'aria-owns', 'aria-relevant'], // prettier-ignore
    supportedRoles: ['generic'],
  },

  // Content sectioning
  address: {
    defaultRole: 'group',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  article: {
    defaultRole: 'article',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['article', 'application', 'document', 'feed', 'main', 'none', 'presentation', 'region'], // prettier-ignore
  },
  aside: {
    defaultRole: 'complementary',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['complementary', 'feed', 'none', 'note', 'presentation', 'region', 'search'],
  },
  footer: {
    defaultRole: 'contentinfo',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['contentinfo', 'generic', 'group', 'none', 'presentation'],
  },
  header: {
    defaultRole: 'banner',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['banner', 'generic', 'group', 'none', 'presentation'],
  },
  h1: {
    defaultRole: 'heading',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['heading', 'none', 'presentation', 'tab'],
  },
  h2: {
    defaultRole: 'heading',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['heading', 'none', 'presentation', 'tab'],
  },
  h3: {
    defaultRole: 'heading',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['heading', 'none', 'presentation', 'tab'],
  },
  h4: {
    defaultRole: 'heading',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['heading', 'none', 'presentation', 'tab'],
  },
  h5: {
    defaultRole: 'heading',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['heading', 'none', 'presentation', 'tab'],
  },
  h6: {
    defaultRole: 'heading',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['heading', 'none', 'presentation', 'tab'],
  },
  hgroup: {
    defaultRole: 'group',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  main: {
    defaultRole: 'main',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['main'],
  },
  nav: {
    defaultRole: 'navigation',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['menu', 'menubar', 'navigation', 'none', 'presentation', 'tablist'],
  },
  section: {
    defaultRole: 'region', // note: for <section>, we can’t determine the accessible name without scanning the entire document. Assume it’s "region".
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['alert', 'alertdialog', 'application', 'banner', 'complementary', 'contentinfo', 'dialog', 'document', 'feed', 'generic', 'group', 'log', 'main', 'marquee', 'navigation', 'none', 'note', 'presentation', 'region', 'search', 'status', 'tabpanel'], // prettier-ignore
  },
  search: {
    defaultRole: 'search',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['form', 'group', 'none', 'presentation', 'region', 'search'],
  },

  // Text content
  blockquote: {
    defaultRole: 'blockquote',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  dd: {
    // - html-aria: no corresponding role
    // - AAM: definition
    // - Chrome, Firefox, Safari: definition
    defaultRole: 'definition',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['definition'],
  },
  div: {
    defaultRole: 'generic',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  dl: {
    // - html-aria: no corresponding role
    // - AAM: list
    // - Chrome: Definitionlist, Firefox: definitionlist, Safari: no corresponding role
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['group', 'list', 'none', 'presentation'],
  },
  dt: {
    // - html-aria: no corresponding role
    // - AAM: term
    // - Chrome, Firefox, Safari: term
    defaultRole: 'term',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['listitem', 'term'],
  },
  figcaption: {
    // - html-aria: no corresponding role
    // - AAM: caption
    // - Chrome, Firefox, Safari: caption
    defaultRole: 'caption',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ['caption', 'group', 'none', 'presentation'],
  },
  figure: {
    defaultRole: 'figure',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES, // Note: there are some minor behavioral quirks here which we gloss over,
  },
  hr: {
    defaultRole: 'separator',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['none', 'presentation', 'separator'],
  },
  li: {
    defaultRole: 'listitem',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['listitem'],
  },
  menu: {
    defaultRole: 'list',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['group', 'list', 'listbox', 'menu', 'menubar', 'none', 'presentation', 'radiogroup', 'tablist', 'toolbar', 'tree'], // prettier-ignore
  },
  ol: {
    defaultRole: 'list',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['group', 'list', 'listbox', 'menu', 'menubar', 'none', 'presentation', 'radiogroup', 'tablist', 'toolbar', 'tree'], // prettier-ignore
  },
  p: {
    defaultRole: 'paragraph',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  pre: {
    defaultRole: 'generic',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  ul: {
    defaultRole: 'list',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['group', 'list', 'listbox', 'menu', 'menubar', 'none', 'presentation', 'radiogroup', 'tablist', 'toolbar', 'tree'], // prettier-ignore
  },

  // Inline text semantics
  a: {
    defaultRole: 'link',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['button', 'checkbox', 'link', 'menuitem', 'menuitemcheckbox', 'menuitemradio', 'option', 'radio', 'switch', 'tab', 'treeitem'], // prettier-ignore
  },
  abbr: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  b: {
    defaultRole: 'generic',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  bdi: {
    defaultRole: 'generic',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  bdo: {
    defaultRole: 'generic',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  br: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: ['aria-hidden'],
    supportedRoles: ['none', 'presentation'],
  },
  cite: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  code: {
    defaultRole: 'code',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  data: {
    defaultRole: 'generic',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  dfn: {
    defaultRole: 'term',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  em: {
    defaultRole: 'emphasis',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  i: {
    defaultRole: 'generic',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  kbd: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  mark: {
    defaultRole: 'mark',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  q: {
    defaultRole: 'generic',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  rp: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  rt: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  ruby: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  s: {
    defaultRole: 'deletion',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  samp: {
    defaultRole: 'generic',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  small: {
    defaultRole: 'generic',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  span: {
    defaultRole: 'generic',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  strong: {
    defaultRole: 'strong',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  sub: {
    defaultRole: 'subscript',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  sup: {
    defaultRole: 'superscript',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  time: {
    defaultRole: 'time',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  u: {
    defaultRole: 'generic',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  var: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  wbr: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: ['aria-hidden'],
    supportedRoles: ['none', 'presentation'],
  },

  // Image and multimedia
  area: {
    defaultRole: 'link',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['link'],
  },
  audio: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['application'],
  },
  img: {
    defaultRole: 'none',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['img', 'image', 'none', 'presentation'],
  },
  map: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: [],
  },
  track: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: [],
  },
  video: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['application'],
  },

  // Embedded content
  embed: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['application', 'document', 'img', 'image', 'none', 'presentation'],
  },
  iframe: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['application', 'document', 'img', 'image', 'none', 'presentation'],
  },
  object: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['application', 'document', 'img', 'image'],
  },
  picture: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: ['aria-hidden'],
    supportedRoles: [],
  },
  source: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: [],
  },

  // SVG and MathML
  svg: {
    defaultRole: 'graphics-document',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  math: {
    defaultRole: 'math',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['math'],
  },

  // Scripting
  canvas: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  noscript: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: [],
  },
  script: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: [],
  },

  del: {
    defaultRole: 'deletion',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  ins: {
    defaultRole: 'insertion',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },

  // Table content
  caption: {
    defaultRole: 'caption',
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: ['caption'],
  },
  col: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: NO_ROLES,
  },
  colgroup: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: NO_ROLES,
  },
  table: {
    defaultRole: 'table',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  tbody: {
    defaultRole: 'rowgroup',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  td: {
    defaultRole: 'cell',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['cell'],
  },
  tfoot: {
    defaultRole: 'rowgroup',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  th: {
    defaultRole: 'columnheader',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['cell', 'columnheader', 'gridcell', 'rowheader'],
  },
  thead: {
    defaultRole: 'rowgroup',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  tr: {
    defaultRole: 'row',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['row'],
  },

  // Forms
  button: {
    defaultRole: 'button',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['button', 'checkbox', 'combobox', 'gridcell', 'link', 'menuitem', 'menuitemcheckbox', 'menuitemradio', 'option', 'radio', 'separator', 'slider', 'switch', 'tab', 'treeitem'], // prettier-ignore
  },
  datalist: {
    defaultRole: 'listbox',
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: ['listbox'],
  },
  fieldset: {
    defaultRole: 'group',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['group', 'none', 'presentation', 'radiogroup'],
  },
  form: {
    defaultRole: 'form',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['form', 'none', 'presentation', 'search'],
  },
  input: {
    defaultRole: 'textbox',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['combobox', 'searchbox', 'spinbutton', 'textbox'],
  },
  label: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: [],
  },
  legend: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: true,
    supportedAttributesOverride: undefined,
    supportedRoles: [],
  },
  meter: {
    defaultRole: 'meter',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['meter'],
  },
  optgroup: {
    defaultRole: 'group',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['group'],
  },
  option: {
    defaultRole: 'option',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['option'],
  },
  output: {
    defaultRole: 'status',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  progress: {
    defaultRole: 'progressbar',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['progressbar'],
  },
  select: {
    defaultRole: 'combobox',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['combobox', 'menu'],
  },
  textarea: {
    defaultRole: 'textbox',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['textbox'],
  },

  // Interactive elements
  details: {
    defaultRole: 'group',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['group'],
  },
  dialog: {
    defaultRole: 'dialog',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ['alertdialog', 'dialog'],
  },
  summary: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },

  // Web Components
  slot: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: [],
  },
  template: {
    defaultRole: NO_CORRESPONDING_ROLE,
    namingProhibited: false,
    supportedAttributesOverride: [],
    supportedRoles: [],
  },

  // SVG
  // @see https://www.w3.org/TR/svg-aam-1.0/#mapping_role_table
  // a: (use HTML <a>)
  animate: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  animateMotion: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  animateTransform: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  // audio: (use HTML <audio>)
  // canvas: (use HTML <canvas>)
  circle: SVG_MAYBE_ACCESSIBLE_ELEMENT,
  clipPath: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  defs: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  desc: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  ellipse: SVG_MAYBE_ACCESSIBLE_ELEMENT,
  feBlend: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feColorMatrix: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feComponentTransfer: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feComposite: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feConvolveMatrix: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feDiffuseLighting: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feDisplacementMap: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feDistantLight: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feDropShadow: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feFlood: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feFuncA: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feFuncB: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feFuncG: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feFuncR: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feGaussianBlur: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feImage: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feMerge: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feMergeNode: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feMorphology: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feOffset: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  fePointLight: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feSpecularLighting: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feSpotLight: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feTile: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  feTurbulence: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  filter: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  foreignObject: SVG_MAYBE_ACCESSIBLE_ELEMENT,
  g: SVG_MAYBE_ACCESSIBLE_ELEMENT,
  image: SVG_MAYBE_ACCESSIBLE_ELEMENT,
  line: SVG_MAYBE_ACCESSIBLE_ELEMENT,
  linearGradient: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  marker: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  mask: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  metadata: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  mpath: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  path: SVG_MAYBE_ACCESSIBLE_ELEMENT,
  pattern: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  polygon: SVG_MAYBE_ACCESSIBLE_ELEMENT,
  polyline: SVG_MAYBE_ACCESSIBLE_ELEMENT,
  radialGradient: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  rect: SVG_MAYBE_ACCESSIBLE_ELEMENT,
  set: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  stop: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  // style: (use HTML <style>)
  switch: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  symbol: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
  // Note: text is the ONLY SVG element that defaults to "group" unconditionally
  // because it contains text nodes by its nature.
  text: {
    defaultRole: 'group',
    namingProhibited: false,
    supportedAttributesOverride: undefined,
    supportedRoles: ALL_ROLES,
  },
  textPath: SVG_MAYBE_ACCESSIBLE_ELEMENT,
  // title: (use HTML <title>)
  // track: (use HTML <track>)
  tspan: SVG_MAYBE_ACCESSIBLE_ELEMENT,
  use: SVG_MAYBE_ACCESSIBLE_ELEMENT,
  // video: (use HTML <video>)
  view: SVG_ALWAYS_INACCESSIBLE_ELEMENT,
};
