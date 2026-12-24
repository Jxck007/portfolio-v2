---
title: "Operating a small Linux home lab on an Android phone"
slug: "operating-an-arm64-android-home-lab"
description: "A service lifecycle checklist for an ARM64 Termux lab: boot startup, supervision, private access and device health."
theme: "SELF-HOSTING"
tags: ["linux","termux","jellyfin","tailscale","monitoring"]
diagram: [["Phone boots","Termux:Boot","Service supervisor","Jellyfin"],["Private client","Tailscale","Local service","Health checks"]]
laneLabels: ["Startup path","Access path"]
caption: "A supervised service and a reachable private network solve different operating problems."
relatedCase: "igris-cinema"
publishedOn: "2026-12-24"
---

An old Android phone is an interesting infrastructure learning environment because its limitations are visible. Storage can run out, the device can heat up, and the operating system behaves differently from a dedicated Linux server.

IGRIS Cinema repurposes a Realme 6 as a small ARM64 media service host. Termux provides the Linux userspace, Jellyfin serves the library, runit supervises services, and Termux:Boot is used for startup after reboot. Private connectivity uses Tailscale. The lab includes a control view for device temperature, storage and battery readings.

## Separate service recovery from access

A boot launcher can start the service list after the device starts. A supervisor handles a process that exits while the host stays alive. Neither guarantees that the device itself will remain online. When I test a small host, I want to verify the service after a deliberate restart rather than assume the startup command worked.

Private network access is another boundary. Tailscale provides connectivity between authorized devices. That is not the same thing as an outbound VPN gateway, and I do not treat it as proof that every network request takes a particular exit route.

## Small-host checks worth keeping

- Check whether the service actually listens after boot or a controlled restart.
- Validate playback through an authorized client, not only a local health response.
- Keep application configuration separate from the media library.
- Monitor free storage, battery and temperature and act before resource exhaustion.
- Back up configurations and verify that a restore can be performed without overwriting originals.

These are operating practices and learning goals, not an uptime service-level agreement. A phone's power management and thermal limits remain relevant. No public service addresses or private library details are included.

The project is about hosting and operating services on constrained hardware. My separate [CPU inference lab](/work/cpu-inference-lab/) uses a laptop to benchmark language models; the phone is not being represented as an AI inference machine.
