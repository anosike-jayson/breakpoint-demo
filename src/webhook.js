export function handleWebhook(event, ledger) {
  if (event.type !== 'charge.success') return 'ignored';
  const { reference, amount, currency } = event.data;
  if (!reference) return 'ignored';
  if (ledger.has(reference)) return 'duplicate';
  ledger.set(reference, { amount, currency: currency.toUpperCase() });
  return 'recorded';
}
