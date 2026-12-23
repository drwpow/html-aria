import { elementRoles } from 'aria-query';
import { getRole as domAccessibilityApiGetRole } from 'dom-accessibility-api';
import { it } from 'vitest';
import { getRole } from '../../dist/index.mjs';

it('getRole (virtual)', async ({ bench }) => {
  await bench('html-aria', () => {
    getRole({ attributes: { type: 'checkbox' }, tagName: 'input' });
  }).run();

  await bench('aria-query', () => {
    elementRoles.get({
      attributes: [{ name: 'type', value: 'checkbox' }],
      name: 'input',
    });
  }).run();
});

if (typeof document !== 'undefined') {
  it('getRole (HTMLElement)', async ({ bench }) => {
    const element = document.createElement('input');
    element.type = 'checkbox';

    await bench('html-aria', () => {
      getRole(element);
    }).run();

    await bench('dom-accessibility-api', () => {
      domAccessibilityApiGetRole(element);
    }).run();
  });
}
