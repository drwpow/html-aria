import { type RoleData, roles } from '../lib/aria-roles.js';
import { tags } from '../lib/html.js';
import { hasLandmarkParent } from '../lib/util.js';
import type { VirtualAncestorList, VirtualElement } from '../types.js';

export function getFooterRole(
  element: Element | VirtualElement,
  options?: { ancestors?: VirtualAncestorList },
): RoleData | undefined {
  if (hasLandmarkParent(element, options?.ancestors)) {
    return roles.generic;
  }
  return tags.footer.defaultRole ? roles[tags.footer.defaultRole] : undefined;
}
