import {test} from 'node:test';import assert from 'node:assert/strict';import {validate} from './validation.js';
test('valid task',()=>assert.equal(validate({title:'Study SQL',completed:false}),null));
test('blank title',()=>assert.ok(validate({title:'  '})));
test('long title',()=>assert.ok(validate({title:'a'.repeat(121)})));
test('invalid completed',()=>assert.ok(validate({title:'Task',completed:'yes'})));
test('missing body',()=>assert.ok(validate(null)));
