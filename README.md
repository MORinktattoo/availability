# Mor Ink Availability (screen only)

Version 0.3.19. This repository holds only the app screen. Everything private (Google keys, bookings, settings) lives in the Wix backend at mortattoo.com, which only answers signed-in requests.


## Same-day opening prototype

Open [demo/index.html](demo/index.html) locally in a browser. Set a service, appointment time, and advertising cutoff. Open the slot, copy the message, and inspect the sample booking handoff. Mark the slot filled or advance the demo clock to the cutoff to see the offer disappear. Reload to reset the clock.

### Adapt the workflow for your shop

1. Give staff a way to open an offer with a service, start time, and cutoff. Show the active offer on a stable public page.
2. Send customers to your existing scheduler and let it confirm bookings. A printed QR code can point to the stable availability page.
3. Remove the offer when staff closes it, a booking fills it, or the cutoff passes. A real deployment should enforce the cutoff on the server using the shop's timezone and protect changes with staff authentication.
4. Measure how many announced openings get filled and how long they take to fill. Keep client details in your booking system.

The prototype uses a simulated clock, a fictional booking handoff, and no backend. The booking link, automatic scheduler updates, and printed QR code are integration ideas.
