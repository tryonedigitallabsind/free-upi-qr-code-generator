const test = require('node:test');
const assert = require('node:assert');
const Core = require('../core.js');

test('builds a upi link', () => assert.strictEqual(Core.link({ vpa: 'shop@bank', name: 'A & B', amount: '10', note: 'x' }), 'upi://pay?pa=shop%40bank&pn=A%20%26%20B&am=10.00&cu=INR&tn=x'));
test('rejects bad input', () => {
  assert.strictEqual(Core.link({ vpa: 'nope' }), '');
  assert.strictEqual(Core.link({ vpa: 'shop@bank', amount: '-5' }), '');
  assert.ok(Core.check('shop@bank', '0'));
});
test('every poster language is complete', () => Object.values(Core.LANG).forEach(l => assert.ok(l.title && l.foot)));
