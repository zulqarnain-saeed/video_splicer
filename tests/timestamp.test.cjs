const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Exercise the production parser in index.html without a browser or dependencies.
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const source = html.match(/^  function parseTime\(str\)\{[\s\S]*?^  \}/m);
assert.ok(source, 'parseTime function not found in index.html');
const parseTime = vm.runInNewContext(`(${source[0]})`);

const valid = [
  ['0', 0], ['2.5', 2.5], ['0:02.5', 2.5], ['1:30', 90],
  ['1:02:03.5', 3723.5], ['  1 : 02.5  ', 62.5],
  ['00:00:00', 0], ['.5', 0.5], ['2.', 2], ['+2.5', 2.5],
  ['-2.5', -2.5], ['-0', -0], ['2e1', 20], ['2.5e-1', 0.25],
  ['1:75', 135], ['1.5:30', 120], ['1:2:3', 3723],
  ['  2.5\t', 2.5], ['1:2e1', 80], ['01:02:03', 3723],
];
for (const [input, expected] of valid) {
  test(`accepts ${JSON.stringify(input)}`, () => {
    assert.equal(parseTime(input), expected);
  });
}

const invalid = [
  '0:02.5junk', '2.5seconds', '1junk:02', '1:2junk:3',
  '1:2:3junk', '1:2.3.4', '2e', '2e+', '1 2', '0x10',
  '0b10', '0o10', '1,5', '1_000', 'Infinity', '-Infinity',
  '1e309', '1e308:0', '1:1e309', '', '   ', ':2', '2:',
  '1::2', '1:2:3:4', 'abc', 'NaN', '.', null, undefined,
];
for (const input of invalid) {
  test(`rejects ${String(JSON.stringify(input))}`, () => {
    assert.ok(Number.isNaN(parseTime(input)), 'expected NaN');
  });
}
