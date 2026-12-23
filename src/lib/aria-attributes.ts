import type {
  ARIAAttribute,
  AttributeData,
  DragAndDropAttribute,
  GlobalAttribute,
  LiveRegionAttribute,
  RelationshipAttribute,
  WidgetAttribute,
} from '../types.js';

// note: all fields required to be monomorphic
export const globalAttributes: Record<GlobalAttribute, AttributeData> = {
  'aria-atomic': { category: ['global', 'liveregion'], default: false, type: 'true/false' },
  'aria-braillelabel': { category: ['global'], default: undefined, type: 'string' },
  'aria-brailleroledescription': { category: ['global'], default: undefined, type: 'string' },
  'aria-busy': { category: ['global', 'liveregion'], default: false, type: 'true/false' },
  'aria-controls': { category: ['global', 'relationship'], default: undefined, type: 'string' },
  'aria-current': { category: ['global'], default: undefined, type: 'string' },
  'aria-describedby': { category: ['global', 'relationship'], default: undefined, type: 'string' },
  'aria-description': { category: ['global'], default: undefined, type: 'string' },
  'aria-details': { category: ['global', 'relationship'], default: undefined, type: 'string' },
  'aria-dropeffect': { category: ['global', 'draganddrop'], default: undefined, type: 'string' },
  'aria-flowto': { category: ['global', 'relationship'], default: undefined, type: 'string' },
  'aria-grabbed': {
    category: ['global', 'draganddrop'],
    default: undefined,
    type: 'true/false/undefined',
  },
  'aria-hidden': {
    category: ['global', 'widget'],
    default: undefined,
    type: 'true/false/undefined',
  },
  'aria-keyshortcuts': { category: ['global'], default: undefined, type: 'string' },
  'aria-label': { category: ['global', 'widget'], default: undefined, type: 'string' },
  'aria-labelledby': {
    category: ['global', 'relationship'],
    default: undefined,
    type: 'idRefList',
  },
  'aria-live': {
    category: ['global', 'liveregion'],
    default: 'off',
    type: 'token',
    values: ['assertive', 'off', 'polite'],
  },
  'aria-owns': { category: ['global', 'relationship'], type: 'idRefList' },
  'aria-relevant': {
    category: ['global', 'liveregion'],
    default: 'additions text',
    type: 'tokenList',
    values: ['additions', 'removals', 'text', 'all'],
  },
  'aria-roledescription': { category: ['global'], default: undefined, type: 'string' },
};

export const widgetAttributes: Record<WidgetAttribute, AttributeData> = {
  'aria-autocomplete': {
    category: ['widget'],
    default: 'none',
    type: 'token',
    values: ['inline', 'list', 'both', 'none'],
  },
  'aria-checked': { category: ['widget'], default: undefined, type: 'tristate' },
  'aria-disabled': { category: ['widget'], default: false, type: 'true/false' },
  'aria-errormessage': { category: ['widget', 'relationship'], default: undefined, type: 'string' },
  'aria-expanded': { category: ['widget'], default: undefined, type: 'true/false/undefined' },
  'aria-haspopup': {
    category: ['widget'],
    default: 'false',
    type: 'token',
    values: ['false', 'true', 'menu', 'listbox', 'tree', 'grid', 'dialog'],
  },
  'aria-hidden': globalAttributes['aria-hidden'],
  'aria-invalid': {
    category: ['widget'],
    default: 'false',
    type: 'token',
    values: ['grammar', 'false', 'spelling', 'true'],
  },
  'aria-label': globalAttributes['aria-label'],
  'aria-level': { category: ['widget'], type: 'integer' },
  'aria-modal': { category: ['widget'], default: false, type: 'true/false' },
  'aria-multiline': { category: ['widget'], default: false, type: 'true/false' },
  'aria-multiselectable': { category: ['widget'], default: false, type: 'true/false' },
  'aria-orientation': {
    category: ['widget'],
    default: undefined,
    type: 'token',
    values: ['horizontal', 'vertical'],
  },
  'aria-placeholder': { category: ['widget'], type: 'string' },
  'aria-pressed': { category: ['widget'], default: undefined, type: 'tristate' },
  'aria-readonly': { category: ['widget'], default: false, type: 'true/false' },
  'aria-required': { category: ['widget'], default: false, type: 'true/false' },
  'aria-selected': { category: ['widget'], default: undefined, type: 'true/false/undefined' },
  'aria-sort': {
    category: ['widget'],
    default: 'none',
    type: 'token',
    values: ['ascending', 'descending', 'none', 'other'],
  },
  'aria-valuemax': { category: ['widget'], default: undefined, type: 'number' },
  'aria-valuemin': { category: ['widget'], type: 'number' },
  'aria-valuenow': { category: ['widget'], type: 'number' },
  'aria-valuetext': { category: ['widget'], default: undefined, type: 'string' },
};

export const liveregionAttributes: Record<LiveRegionAttribute, AttributeData> = {
  'aria-atomic': globalAttributes['aria-atomic'],
  'aria-busy': globalAttributes['aria-busy'],
  'aria-live': globalAttributes['aria-live'],
  'aria-relevant': globalAttributes['aria-relevant'],
};

export const draganddropAttributes: Record<DragAndDropAttribute, AttributeData> = {
  'aria-dropeffect': globalAttributes['aria-dropeffect'],
  'aria-grabbed': globalAttributes['aria-grabbed'],
};

export const relationshipAttributes: Record<RelationshipAttribute, AttributeData> = {
  'aria-activedescendant': { category: ['relationship'], type: 'idRef' },
  'aria-colcount': { category: ['relationship'], type: 'integer' },
  'aria-colindex': { category: ['relationship'], type: 'integer' },
  'aria-colindextext': { category: ['relationship'], type: 'string' },
  'aria-colspan': { category: ['relationship'], type: 'integer' },
  'aria-controls': globalAttributes['aria-controls'],
  'aria-describedby': globalAttributes['aria-describedby'],
  'aria-details': globalAttributes['aria-details'],
  'aria-errormessage': widgetAttributes['aria-errormessage'],
  'aria-flowto': globalAttributes['aria-flowto'],
  'aria-labelledby': globalAttributes['aria-labelledby'],
  'aria-owns': globalAttributes['aria-owns'],
  'aria-posinset': { category: ['relationship'], type: 'integer' },
  'aria-rowcount': { category: ['relationship'], type: 'integer' },
  'aria-rowindex': { category: ['relationship'], type: 'integer' },
  'aria-rowindextext': { category: ['relationship'], type: 'string' },
  'aria-rowspan': { category: ['relationship'], type: 'integer' },
  'aria-setsize': { category: ['relationship'], type: 'integer' },
};

// Note: this would also throw a type error if we missed any!
export const attributes: Record<ARIAAttribute, AttributeData> = {
  ...globalAttributes,
  ...widgetAttributes,
  ...liveregionAttributes,
  ...draganddropAttributes,
  ...relationshipAttributes,
};

export const ALL_ATTRIBUTES = Object.keys(attributes).sort((a, b) =>
  a.localeCompare(b),
) as ARIAAttribute[];
export const NO_ATTRIBUTES: ARIAAttribute[] = [];
