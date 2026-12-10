import {test} from 'node:test';import assert from 'node:assert/strict';import {classify} from './analyzer.js';
test('classifies commit messages',()=>{assert.equal(classify('fix: SQL error'),'Bug');assert.equal(classify('migrate Oracle to PostgreSQL'),'Migration');assert.equal(classify('feat: export'),'Feature');assert.equal(classify('misc'),'Task')});
