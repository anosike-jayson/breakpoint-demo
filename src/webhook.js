/** Records successful payments in the ledger, once per provider reference. */
export function handleWebhook(event, ledger) {
  if (event.type !== 'charge.success') return 'ignored';
  const { reference, amount, currency } = event.data;
  if (ledger.has(reference)) return 'duplicate';
  ledger.set(reference, { amount, currency });
  return 'recorded';
}
