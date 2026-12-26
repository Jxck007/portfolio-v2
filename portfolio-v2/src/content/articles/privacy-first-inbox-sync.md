---
title: "Designing a scheduled inbox monitor with a clear freshness signal"
slug: "privacy-first-inbox-sync"
description: "A small serverless inbox workflow using isolated Apps Script jobs, a write-only boundary, a private store and transparent refresh feedback."
theme: "SERVERLESS AUTOMATION"
tags: ["cloudflare","google-apps-script","d1","access","monitoring"]
diagram: [["Scheduled job","Select relevant mail","Scoped write","Private store"],["Owner sign-in","Read dashboard","Sync timestamp","Refresh result"]]
laneLabels: ["Ingestion path","Dashboard path"]
caption: "Ingestion and reading use different access boundaries. Refresh reads the existing synchronized state."
relatedCase: "inbox-monitor"
publishedOn: "2026-12-24"
updatedOn: "2026-12-27"
---

A simple inbox dashboard gets harder to reason about when it reads multiple accounts and runs in the background. I wanted a small tool where the status says what really happened, rather than using one green indicator for every operation.

The private monitor uses separate Google Apps Script jobs on a schedule. Ingestion selects relevant messages and sends bounded records to a write-only endpoint. Cloudflare Workers handles the request boundary, D1 stores normalized records, and Cloudflare Access plus an application-side owner check protects the dashboard. Credentials and private message content are not part of this article.

## Freshness is not the same as refresh

There are three different events worth representing:

- A mailbox script reads its permitted mailbox and completes a sync.
- The store receives and accepts the selected message records.
- The dashboard reloads the latest stored state and shows it to the signed-in owner.

The last event does not imply the first one just happened. The dashboard displays timestamps per account, shows a loading indicator while fetching, distinguishes success from a no-change result, and retains previous data on a fetch error.

## Check the access boundaries independently

The scheduler requires only the mailbox read permissions used by its script. Ingestion needs a separate scoped write capability, not dashboard read access. The dashboard has its own owner authentication. It should be possible to test each boundary without using a real private message or exposing the ingestion credential.

The private implementation has three configured accounts, each with verified autonomous 15-minute scheduled runs. Local security and browser checks used synthetic content. The unauthenticated dashboard and read endpoint were redirected, and unauthorized ingestion was rejected. Those are observed checks, not a guarantee that scheduled processing will never fail.

## Moving from synchronized mail to a reviewed workflow

A later export-adapter experiment treats each account cursor independently and binds a normalized observation to exact opportunity and receipt evidence. The controlled tests cover cursor freshness, replay deduplication and rejecting ambiguous or unconfirmed records. This is deliberately read-only metadata handling followed by an operator review; the arrival of an email does not by itself authorize a status change or outbound message. The third account’s current direct access and the scoped transport still require verification. The adapter is not yet a live Career OS inbox integration.

The architecture deliberately avoids publishing mailbox identifiers, private dashboard URLs, tokens and message contents. The [inbox monitor case study](/work/inbox-monitor/) describes the verified workflow and its scope. For another operational boundary, see [checking a Cloudflare Pages production deployment](/articles/verify-cloudflare-pages-release/).
