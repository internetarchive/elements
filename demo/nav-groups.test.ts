import { describe, expect, test } from 'vitest';

import { groupEntries, OTHER_GROUP } from './nav-groups';

const entry = (tag: string, name: string) => ({ tag, name });

const button = entry('ia-button', 'Button');
const combo = entry('ia-combo-box', 'Combo box');
const dropdown = entry('ia-dropdown', 'Dropdown');
const icon = entry('ia-icon', 'Icon');
const stray = entry('ia-brand-new', 'Brand new');

const groups = {
  Actions: ['ia-button'],
  Inputs: ['ia-dropdown', 'ia-combo-box'],
  Utilities: ['ia-icon'],
};

const shape = (result: ReturnType<typeof groupEntries>) =>
  result.map(g => [g.name, g.entries.map(e => e.tag)]);

describe('groupEntries', () => {
  test('puts each entry in its group, in the groups’ order', () => {
    expect(
      shape(groupEntries([icon, dropdown, button, combo], groups)),
    ).to.deep.equal([
      ['Actions', ['ia-button']],
      ['Inputs', ['ia-combo-box', 'ia-dropdown']],
      ['Utilities', ['ia-icon']],
    ]);
  });

  test('sorts a group by tag, not by name or by the list’s order', () => {
    // The names sort the other way, so this tells the two apart.
    const zebra = entry('ia-aardvark', 'Zebra');
    const apple = entry('ia-zoo', 'Apple');
    const result = groupEntries([apple, zebra], {
      Things: ['ia-zoo', 'ia-aardvark'],
    });
    expect(result[0].entries.map(e => e.tag)).to.deep.equal([
      'ia-aardvark',
      'ia-zoo',
    ]);
  });

  test('leaves out a group with nothing in it', () => {
    expect(shape(groupEntries([button, icon], groups))).to.deep.equal([
      ['Actions', ['ia-button']],
      ['Utilities', ['ia-icon']],
    ]);
  });

  test('still lists an entry no group names, last, under Other', () => {
    expect(shape(groupEntries([stray, button], groups))).to.deep.equal([
      ['Actions', ['ia-button']],
      [OTHER_GROUP, ['ia-brand-new']],
    ]);
  });

  test('without groups, gives one unnamed list sorted by tag', () => {
    expect(shape(groupEntries([icon, button]))).to.deep.equal([
      [undefined, ['ia-button', 'ia-icon']],
    ]);
  });
});
