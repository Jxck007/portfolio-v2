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

The current work has verified duplicate prevention and restart recovery in an isolated Docker application/worker setup. An encrypted backup was restored into a clean volume with application state and document hashes preserved. The upstream browser renderer produced an actual one-page PDF, with extracted text, embedded fonts and an unchanged digest on reopening.

These tests use synthetic records and simulated submission actions. They did not send a real internship application. Actual model-assisted evaluation has not yet passed the complete validation gate, so it is not part of a claimed end-to-end result. No public deployment is available yet.

A good integration test crosses the boundaries between components, not just isolated helpers. Those boundaries are why the [Career OS case study](/work/career-os/) remains labelled as work in progress.

For a different kind of reconciliation problem, see the [local preview-database cleanup experiment](/articles/pr-preview-database-cleanup/), which exercises retryable deletion and makes a similar distinction between observed state and assumptions.
