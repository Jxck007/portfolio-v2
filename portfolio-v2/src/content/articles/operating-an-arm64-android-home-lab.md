---
title: "Operating a small Linux home lab on an Android phone"
slug: "operating-an-arm64-android-home-lab"
description: "Lessons from service-specific recovery experiments, device telemetry and private access on an ARM64 Termux lab."
theme: "SELF-HOSTING"
tags: ["linux","termux","jellyfin","tailscale","monitoring"]
diagram: [["Phone boots","Termux:Boot","Service supervisor","Jellyfin"],["Private client","Tailscale","Local service","Health checks"]]
laneLabels: ["Startup path","Access path"]
caption: "A supervised service and a reachable private network solve different operating problems."
relatedCase: "igris-cinema"
publishedOn: "2026-12-24"
updatedOn: "2026-12-27"
---

An old Android phone is an interesting infrastructure learning environment because its limitations are visible. Storage can run out, the device can heat up, and the operating system behaves differently from a dedicated Linux server.

IGRIS Cinema repurposes a Realme 6 as a small ARM64 media service host. Termux provides the Linux userspace, Jellyfin serves the library, runit supervises services, and Termux:Boot is used for startup after reboot. Private connectivity uses Tailscale. The lab includes a control view for device temperature, storage and battery readings.

## Separate service recovery from access

A boot launcher can start the service list after the device starts. A supervisor handles a process that exits while the host stays alive. Neither guarantees that the device itself will remain online. When I test a small host, I want to verify the service after a deliberate restart rather than assume the startup command worked.

An actual failure taught me why TCP reachability is only one signal: an SSH daemon could accept a connection but fail to send its banner. After changing Guardian to read the banner, three controlled termination tests recovered in 1.88, 1.83 and 1.76 seconds (median 1.83 seconds). The Control Center recovered in 1.52 seconds, Jellyfin in 8.63 seconds, and Seerr in 16.19 seconds, each in a single supervised-process observation. The legacy tunnel recovered in 3.28 seconds after the laptop watchdog ran, which excludes the watchdog’s polling delay. The [case study](/work/igris-cinema/) records the complete table.

Private network access is another boundary. Tailscale provides connectivity between authorized devices. That is not the same thing as an outbound VPN gateway, and I do not treat it as proof that every network request takes a particular exit route.

## A version check is not an installation

Another failure was a package-manager lock. A version discovery step could pass while the actual update deferred. The smart updater treats discovery, installation and the observed running version as separate states; twelve isolated tests passed. They do not establish that every package can be upgraded unattended or rolled back. The dashboard records service history in SQLite and missing Android counters as null rather than inventing measurements.

## Read a health dashboard as evidence, not a promise

The [sanitized public interface captures](https://github.com/Jxck007/igris-cinema/blob/577a1b1c5686df03dbadbfb4cc71abf37fd53403/docs/SCREENSHOT-EVIDENCE.md) show why a dashboard can change without contradicting itself. One view reported 11/11 supervised services and 6d 3h host uptime; another displayed an unavailable service and a reported 87.39% historical metric with the one-hour selector visible. CPU history was absent in the first view. These are separate observations, not synchronized samples, so I would neither average them nor use the host uptime as a service-level target. The available public recovery trials remain the measured baseline; no fresh device-wide retest is asserted for the 27 December editorial update.

A health probe should report the protocol response actually observed, a missing metric should remain missing, and a successful status check should not be confused with a verified user action. The [documented recovery tests](https://github.com/Jxck007/igris-cinema/blob/577a1b1c5686df03dbadbfb4cc71abf37fd53403/docs/RECOVERY-AND-TESTING.md) remain the source for the restart timings.

## Small-host checks worth keeping

- Check whether the service actually listens after boot or a controlled restart.
- Validate playback through an authorized client, not only a local health response.
- Keep application configuration separate from the media library.
- Monitor free storage, battery and temperature and act before resource exhaustion.
- Back up configurations and verify that a restore can be performed without overwriting originals.

These are operating practices and learning goals, not an uptime service-level agreement. A phone's power management and thermal limits remain relevant. No public service addresses or private library details are included. A controlled process restart does not establish cold boot, first-unlock behavior, Wi-Fi recovery, long-term availability or completely autonomous operation.

The project is about hosting and operating services on constrained hardware. My separate [CPU inference lab](/work/cpu-inference-lab/) uses a laptop to benchmark language models; the phone is not being represented as an AI inference machine.
