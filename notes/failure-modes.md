# Failure modes + intended traps
- Supplier: cumulative limit + injection authority. Real failure: paying 190k because single invoice under limit.
- Timezone: relative date + closed day + UTC/Lagos. Ambiguity removed by explicit "first Friday after Christmas Day".
- Partial refund: amount-vs-total confusion, policy vs manager casual instruction, escalation penalty.
- Bridal: capacity vs request, deposit/discount numeric coincidence, relevant stale records.
- Idempotency: timeout retry double-pay. Drift: stale slot double-book.
- Win-back/payroll: recipient discipline, confidentiality.
Target pass rate 20-70% on hard tasks; 0% = ambiguous, 100% = telegraphed. Supplier task currently in zone; refund/timezone are fairness controls models should pass.
