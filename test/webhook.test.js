import test from 'node:test';
import assert from 'node:assert/strict';
import { handleWebhook } from '../src/webhook.js';

const event = { type: 'charge.success', data: { reference: 'demo_1', amount: 500000, currency: 'NGN' } };

test('records a payment once', () => {
  const ledger = new Map();
  assert.equal(handleWebhook(event, ledger), 'recorded');
  assert.equal(handleWebhook(event, ledger), 'duplicate');
  assert.equal(ledger.size, 1);
});

test('ignores other events', () => {
  const ledger = new Map();
  assert.equal(handleWebhook({ type: 'transfer.success', data: {} }, ledger), 'ignored');
  assert.equal(ledger.size, 0);
});

test('ignores payments without a reference', () => {
  const ledger = new Map();
  assert.equal(handleWebhook({ type: 'charge.success', data: { amount: 500000, currency: 'NGN' } }, ledger), 'ignored');
  assert.equal(ledger.size, 0);
});
