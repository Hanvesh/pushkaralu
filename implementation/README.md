# Pushkaralu implementation prototype

A dependency-free, browser-based implementation of the Samanvaya command portal and the 12 proposal landing workflows.

## Run

Open `index.html` in a current browser. No installation, backend, network access, or build tool is required.

## Included

- Telugu-first command overview, alert inbox, incident workspace, and service-health page.
- A dedicated governed-projection landing screen for PS-01 through PS-12.
- Source, timestamp, freshness, confidence, classification, task, and integration-history UI states.
- Human-approval confirmation dialogs that make the actor/system boundary explicit.
- Responsive desktop, tablet, and mobile layouts based on the supplied Stitch design system.
- Fictional data only; no personal records, video, individual tracking, biometric processing, or automatic consequential action.

## Architecture alignment

The prototype intentionally treats Samanvaya as a read model. In a production delivery, each product would be separately deployed with its own API, database, approvals, outbox/event publisher, retention policy, and offline queue. The portal would consume approved `aggregate` and `operational` CloudEvents and deep-link into the owning standalone product.

See `../DEMONSTRATION_FLOWS.md` for a testable walkthrough of every proposal.
