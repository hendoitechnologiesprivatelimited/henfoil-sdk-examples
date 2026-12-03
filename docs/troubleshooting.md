# Troubleshooting

| Symptom | Fix |
|---------|-----|
| Missing API key | Set `HENFOIL_API_KEY` in `.env` |
| HTTP 403 quota | Check plan at https://hendoi.com/pricing |
| Job timeout | Pass `await_job=False` and poll `client.job(id)` |
| HOLD / Trust block | Read `holdCodes`; do not use for certification sign-off |

Contact: support@hendoi.com · +91-9677261485
