---
title: "A PR preview database needs a deletion path"
slug: "pr-preview-database-cleanup"
description: "A reproducible local SQLite lab for pull-request database isolation, retryable cleanup, and why deploy-time concurrency still needs separate safeguards."
theme: "INFRASTRUCTURE"
tags: ["devops","sqlite","testing","automation"]
diagram: [["PR 101","Database 101","Failed delete","Recheck / retry"],["PR 102","Database 102","Unchanged","Still isolated"]]
caption: "Fictional local experiment. The retry checks the simulated PR state; this does not eliminate an actual cloud race."
laneLabels: ["Closed preview", "Unrelated preview"]
coverPath: "/images/writing/pr-preview-database-cleanup.png"
publishedOn: "2026-12-11"
updatedOn: "2026-12-24"
---

A preview is convenient when it is easy to create. It is safe to operate only when you can also tell which resources it owns and remove those resources without touching anything else.

Use the pull request as the stable identity. A retry for PR 101 should reconcile PR 101’s database, not create a duplicate or reset records someone is using to review the change. Separate credentials and fictional seed data make the preview independent of production. Before returning a preview URL, run the migrations and test one useful read or write.

The interesting failure is a close event that is delivered but does not finish cleanup. In the companion SQLite lab, two fictional PRs use separate database files. The review lab exercised five checks: changes in one file did not affect the other; reseeding did not duplicate or overwrite data; an injected deletion error left a retryable resource; a reopened PR was skipped; and repeating cleanup removed only the closed PR's database. The model rechecks status before deletion. That is not an atomic guarantee against a reopen in the gap between the check and the delete.

A deployed version needs stronger safeguards: correlate resources with repo and PR identity, record cleanup outcomes, reconcile stale resources independently of webhook delivery, and use a generation check or another explicit coordination mechanism to keep a stale cleanup from touching a replacement preview. Treat least-privilege credentials, concurrency, and retries as deployment requirements. The local lab demonstrates file isolation and recovery behavior, not network isolation, cloud permissions, TTL cleanup, or the deployed race handling.

[Download the fictional SQLite lab](/downloads/writing/JXCK-Preview-Database-Demo.py) and run it from its directory. It uses the standard library and temporary local files.

```bash
python JXCK-Preview-Database-Demo.py
```

Expect five `PASS` lines. The two files are deleted on exit; the lab does not contact GitHub or a database server.

For a related workflow-recovery problem, see [reconciling an interrupted submission](/articles/idempotent-application-recovery/).
