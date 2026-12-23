# Mor Ink Availability (screen only)

Version 0.3.20. This repository holds only the app screen. Everything private (Google keys, bookings, settings) lives in the Wix backend at mortattoo.com, which only answers signed-in requests.

Run the read-only legacy worker status regression checks with `node tests/fresha-status.cjs`. Job status comes from the Wix window record, not directly from Fresha; a refresh never queues or confirms a job.
