---
title: "Why an interrupted submission needs reconciliation before retry"
slug: "idempotent-application-recovery"
description: "A recovery pattern for a Python and SQLite workflow: persist intent, isolate worker state, reconcile unknown outcomes and restore exact document versions."
theme: "WORKFLOW ENGINEERING"
tags: ["python","sqlite","docker","idempotency","recovery"]
diagram: [["Opportunity identity","Versioned document","Durable intent","Worker dispatch"],["Unknown outcome","Receipt check","Reconcile","Retry only if safe"]]
laneLabels: ["Preparing an action","Recovering an action"]
caption: "The worker can time out after dispatch. The durable owner must not infer that nothing happened."
relatedCase: "career-os"
publishedOn: "2026-12-24"
updatedOn: "2026-12-27"
---

A workflow can lose its connection after it has dispatched an external action. A simple retry may seem reasonable, but it can repeat an action that succeeded before the interruption. For the Career OS integration proof, a repeated application is the useful failure scenario.

The application distinguishes opportunity identity from the observations that report it. Two sources that describe the same requisition should contribute evidence to one record, while two different requisitions with an identical title should remain distinct. An application intent binds the canonical opportunity to the exact profile and document versions.

## Prepare, dispatch, reconcile

An example state machine has three steps:

1. Persist a unique application intent and immutable document digest before a worker can dispatch an action.
2. If the worker's result is missing after dispatch, record an unknown outcome rather than resetting the intent to a new application.
3. Reconcile observed receipts before permitting any retry. Replaying an existing intent must return its state instead of creating a second submission.

A unique key and a transaction help prevent two workers from starting the same intent. They do not, by themselves, prevent duplicates in an external service. The workflow also needs a receipt or a reliable external idempotency mechanism.

## Evidence from the integration proof

The initial integration proof verified duplicate prevention and restart recovery in an isolated application/worker setup. An encrypted backup was restored into a clean volume with application state and document hashes preserved. The upstream browser renderer produced an actual one-page PDF with extracted text, embedded fonts and an unchanged digest on reopening.

A later private single-owner HTTPS prototype added version-bound packet preparation, reviewed receipt attachment, explicit historical import approval, and a mailbox metadata review queue. The operator must select an exact receipt or reconcile an unknown result; a message with an ambiguous identity does not automatically change the application state. Replaying the same normalized record is safe because the owner ledger checks the exact stable opportunity and receipt evidence.

At the 27 December consolidation checkpoint, the private main CI ran 184 tests: 183 passed and one optional parser-only integration test was skipped. This covers synthetic fixtures, not 183 actual applications. Owner login, restart persistence and encrypted fixture recovery were verified. No real applications were sent, no actual applicant history was imported, and live mailbox transport was not connected in the fixture. Actual model-assisted evaluation still needs its factual validation gate.

The [Career OS case study](/work/career-os/) is now a tested private prototype. It still needs an authorized persistent host, scoped mailbox transport, actual reviewed owner data and model permission before it can be called an operational personal system. No public deployment is claimed.

For a different kind of reconciliation problem, see the [local preview-database cleanup experiment](/articles/pr-preview-database-cleanup/), which exercises retryable deletion and makes a similar distinction between observed state and assumptions.
