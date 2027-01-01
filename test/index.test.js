const test = require('node:test');
const assert = require('node:assert');
const greet = require('../src/index');

test('Application greeting test', () => {
    assert.strictEqual(greet('DevOps'), 'Hello, DevOps!');
});