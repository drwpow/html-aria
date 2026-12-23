import { describe, expect, test } from 'vitest';
import { getRole } from '../../src/index.js';

describe('input[type=checkbox][switch]', () => {
  test('maps checkbox with switch attribute to switch role', () => {
    expect(getRole({ tagName: 'input', attributes: { type: 'checkbox', switch: '' } })?.name).toBe('switch');
  });

  test('maps ordinary checkbox to checkbox role', () => {
    expect(getRole({ tagName: 'input', attributes: { type: 'checkbox' } })?.name).toBe('checkbox');
  });

  test('switch attribute does not affect other input types', () => {
    expect(getRole({ tagName: 'input', attributes: { type: 'text', switch: '' } })?.name).toBe('textbox');
  });
});
