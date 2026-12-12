# Demonstration flows — Godavari Pushkaralu 2027

This document accompanies the clickable prototype in [`implementation/index.html`](implementation/index.html). Open that file directly in a modern browser. It uses fictional, aggregate operational data and performs no network calls.

## Demonstration rules

- Every product has an independent product boundary. The portal view is a governed read projection and does not write to a product database.
- Click **Review** or **Review and approve** to show the human confirmation and audit pattern. Confirmation records a local prototype toast only. It does not dispatch a responder, close a ghat, or publish a public message.
- All timestamps are IST. Product cards show source, freshness, and confidence/projection provenance.
- Sensitive personal information is intentionally absent. The prototype does not use facial recognition, individual tracking, vehicle plates, or video.

## 1. PS-01 JanaPravaha — crowd density and congestion

1. Select **జనప్రవాహ / JanaPravaha** in the left navigation.
2. Read the red GH-04 zone on the operational map and the `0.92` confidence value.
3. Select **Review and approve**. The dialog identifies PS-01 as the authoritative source and shows that metering is human-approved.
4. Cancel or confirm the decision. The demonstration records the audit outcome without automatic crowd control.

**Expected outcome:** An officer sees aggregate density, flow/forecast context, freshness, and a safe approval boundary.

## 2. PS-02 Abhaya — emergency intake and dispatch

1. Open **అభయ / Abhaya**.
2. Verify that the dashboard shows an operational count, not caller names or phone numbers.
3. Open the action confirmation. It identifies a dispatcher as the accountable approver.
4. Return to **Incidents** and review `INC-2027-00091` to see the correlated operational timeline.

**Expected outcome:** Dispatch remains a dispatcher-confirmed PS-02 action, while the portal exposes only minimum necessary incident status.

## 3. PS-03 Kalayika — lost-person reunification

1. Open **కలయిక / Kalayika**.
2. Note that its card says “2 cases awaiting verification” and the data classification is aggregate.
3. Review the action pattern and task board.

**Expected outcome:** The system supports human case verification and child-protection workflow without displaying names, photos, guardian contacts, or match details.

## 4. PS-04 Margadarshi — verified public information

1. Open **మార్గదర్శి / Margadarshi**.
2. Review the product status and task workflow.
3. Open **Incidents**, then select **Send draft for review** under Public advisory.
4. Confirm the dialog and observe that it submits a draft for PS-04 review rather than publishing it.

**Expected outcome:** Public information follows draft, review, approval, publish, expiry, and withdrawal controls. No public channel is automated.

## 5. PS-05 Saarathi — mobility, parking, and shuttles

1. Open **సారథి / Saarathi**.
2. Review the P-04 watch state on the map and the “Lot P-04 filling” KPI.
3. From **Alerts**, select the PS-05 review action.

**Expected outcome:** A traffic/parking recommendation is presented with a police or authorised officer approval boundary, while crowd and emergency constraints remain visible through governed integration.

## 6. PS-06 Shuchi — sanitation operations

1. Open **శుచి / Shuchi**.
2. Inspect the task board and the delayed freshness indicator where applicable.
3. Select the action review to demonstrate a service-task approval record.

**Expected outcome:** The view supports non-identifying facility status, task/SLA management, and offline-capable field work. It shows no toilet cameras, audio, or visitor identity.

## 7. PS-07 Nirmala — waste and river cleanliness

1. Open **నిర్మల / Nirmala**.
2. Review its source freshness, operational task count, and governed integration history.
3. Select the role-aware action to model supervisor approval for a collection task or route.

**Expected outcome:** Vehicles, bins, waste assets, proof-of-clearance, and backlog can be managed without tracking workers or pilgrims.

## 8. PS-08 Jalanetra — water quality and health

1. Open **జలనేత్ర / Jalanetra**.
2. Note the “1 advisory in review” status and source freshness.
3. In **Alerts**, review the Jalanetra caution-advisory item.
4. Confirm the dialog only to record review. Do not treat it as a public advisory.

**Expected outcome:** A health officer must approve an evidence-based water advisory before CAP/public-information fan-out.

## 9. PS-09 Sthala — GIS atlas

1. Open **స్థల / Sthala**.
2. Use the map and integration-history panel to explain Place ID–based projections.
3. Return to **Overview** and select **Open GIS** from the live-map card.

**Expected outcome:** GIS owns place IDs, geometry, routes, and layer governance. Public, operational, and restricted layers are separately controlled.

## 10. PS-10 Samanvaya — ICCC coordination

1. Open **సమన్వయ / Samanvaya** or **Incidents**.
2. Show the correlation of the emergency report and crowd alert by place/time.
3. Inspect the task board and the decision timeline.
4. Submit the advisory draft for PS-04 review.

**Expected outcome:** Samanvaya coordinates work, correlation, playbooks, and SITREP-style information. It does not override a domain’s dispatch, public publishing, or control action.

## 11. PS-11 Karyasiddhi — works, vendors, and assets

1. Open **కార్యసిద్ధి / Karyasiddhi**.
2. Review the SLA breach KPI, tasks, and integration history.
3. Use the action dialog to model a named review of evidence, a ticket, or asset work.

**Expected outcome:** Work evidence and SLA escalation are audit-ready, but the product never approves bills, payment holds, or penalties automatically.

## 12. PS-12 Darshini — heritage and accessible experience

1. Open **దర్శిని / Darshini**.
2. Review the healthy stream status and product action boundary.
3. Explain that public content remains accessibility-checked, approval-controlled, and subject to safety holds from approved CAP alerts.

**Expected outcome:** Visitors can use low-data, offline, multilingual, accessible content without accounts, trackers, or server-side location tracking.

## Cross-product incident drill

1. Begin at **Overview** and read the two P1 alerts.
2. Select **Review recommendation** for the GH-04 crowd-metering proposal. Confirm the human approval record.
3. Open **Incidents** to show the linked PS-02 medical incident and PS-01 crowd trigger.
4. Select **Send draft for review**. Confirm that PS-04 owns public-message approval.
5. Open **System health** and show the delayed PS-06 feed and fallback-aware degraded state.

**Expected outcome:** Operators can form a common operating picture while ownership, personal-data boundaries, source freshness, and human decision rights are preserved.
