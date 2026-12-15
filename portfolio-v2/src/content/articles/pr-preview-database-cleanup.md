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
---

When a pull request closes, can you delete its preview database without touching another team’s work? To do that safely, you need to know which resources belong to that pull request.

Use the pull request as the stable identity. A retry for PR 101 should reconcile PR 101’s database, not create a duplicate or reset records someone is using to review the change. Separate credentials and fictional seed data make the preview independent of production. Before returning a preview URL, run the migrations and test one useful read or write.

In this lab, the close event arrives, but cleanup fails. In the companion SQLite lab, two fictional PRs use separate database files. The review lab exercised five checks: changes in one file did not affect the other; reseeding did not duplicate or overwrite data; an injected deletion error left a retryable resource; a reopened PR was skipped; and repeating cleanup removed only the closed PR's database. The lab checks the PR status again before deleting. A PR can still reopen between that check and the delete.

In a deployed version, tie each resource to its repository and PR, log the cleanup result, and look for stale resources even if a webhook never arrives. Use a generation check or another coordination mechanism so an old cleanup job can’t delete a replacement preview. Treat least-privilege credentials, concurrency, and retries as deployment requirements. The lab shows how separate files and retries behave. It doesn’t test network isolation, cloud permissions, TTL cleanup, or races in a deployed system.

[Download the fictional SQLite lab](/downloads/writing/JXCK-Preview-Database-Demo.py) and run it from its directory. It uses the standard library and temporary local files.

```bash
python JXCK-Preview-Database-Demo.py
```

Expect five `PASS` lines. The two files are deleted on exit; the lab does not contact GitHub or a database server.
