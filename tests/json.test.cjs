const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, '../json-formatter.html'), 'utf8');
const core = html.split('// Core JSON functions')[1].split('// Browser interface')[0];
const context = vm.createContext({});
vm.runInContext(core, context);
const format = context.formatJSON;

test('two spaces', () => assert.equal(format('{"a":1}'), '{\n  "a": 1\n}'));
test('four spaces', () => assert.equal(format('[1,2]', '    '), '[\n    1,\n    2\n]'));
test('eight spaces', () => assert.equal(format('[1]', '        '), '[\n        1\n]'));
test('tabs', () => assert.equal(format('[1]', '\t'), '[\n\t1\n]'));
test('minify', () => assert.equal(format(' { "a" : [ 1, 2 ] } ', ''), '{"a":[1,2]}'));
test('large number and exponent', () => assert.equal(format(' [9007199254740993, 1e400, -0, 1.2300] ', ''), '[9007199254740993,1e400,-0,1.2300]'));
test('duplicate keys and ordering', () => assert.equal(format('{"z":1,"2":0,"z":3}', ''), '{"z":1,"2":0,"z":3}'));
test('string whitespace, escapes and Unicode', () => {
    const original = '{"a":"  नमस्ते 😀 \\n \\" \\\\ {} [] : , "}';
    assert.equal(format(original, ''), original);
    assert.equal(format(format(original), ''), original);
});
test('empty containers', () => assert.equal(format('{"x":{},"y":[]}'), '{\n  "x": {},\n  "y": []\n}'));
test('nested arrays and objects', () => {
    const original = '[{"a":[true,false,null,{}]},[],{"b":"x"}]';
    assert.equal(format(format(original), ''), original);
});
test('root string', () => assert.equal(format(' "text" '), '"text"'));
test('root null', () => assert.equal(format(' null '), 'null'));
test('leading BOM', () => assert.equal(format('\uFEFF {"a":1}', ''), '{"a":1}'));
for (const input of ['', '{"a":1,}', '{"a":}', '{a:1}', '[1 2]', 'NaN']) {
    test('reject invalid '+JSON.stringify(input), () => assert.throws(() => format(input)));
}
test('depth limit', () => assert.throws(() => format('['.repeat(101)+'0'+']'.repeat(101))));
test('input limit', () => assert.throws(() => format('"'+ 'x'.repeat(1048576)+'"')));
