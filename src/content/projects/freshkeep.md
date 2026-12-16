---
title: FreshKeep
summary: Offline-first Android household food inventory and waste tracking app (Flutter, SQLite/Drift, ML Kit) published in IJETRM (Vol. 10, Issue 12), with a Firebase web demo for testing.
category: Mobile
stack: [Flutter, Dart, SQLite, Drift, ML Kit]
role: Lead Developer & First Author
website: https://airuxph.github.io/FreshKeep
live: https://freshkeep-app-94c9e.web.app/
source: https://github.com/AiruxPH/FreshKeep
publication: Published · IJETRM (Dec 2026)
paperUrl: https://doi.org/10.5281/zenodo.25202454
featured: true
order: 0
status: live
---

## Problem

Household food waste is a major barrier to responsible consumption under United Nations Sustainable Development Goal Target 12.3 (SDG 12.3). University students living independently often struggle to track grocery quantities, monitor printed expiry dates, and record discarded food—while existing apps frequently suffer from slow manual entry, require constant internet/cloud upkeep, or guess expiry dates when packaging labels are missing.

## What I built

FreshKeep is an offline-first Android application built with **Flutter 3.47.2**, **Dart 3.13.2**, and **Drift / SQLite** (schema v9, packaged as a 34.3 MB `arm64-v8a` release APK) that runs on a single device with no login or cloud server:

- **Fast multi-row grocery entry** with past-name suggestions, multiple preset food categories per item, separate batch records, whole-number pieces, decimal gram/milliliter units, and optional local photos (up to 5 MB).
- **Partial use, discard & stock correction** with reasons and exact undo backed by append-only audit and edit history tables.
- **Honest date handling & reminders:** Calendar-based status labels (`Past date`, `Today`, `In 1 to 3 days`, `More than 3 days away`, `Date unknown`), reboot-persistent local notifications, and an offline storage guide covering **16 common foods** across **17 cited rules** (FoodKeeper & National Mango Board).
- **Backup & optional OCR:** Local JSON export and Merge/Replace restore, plus an optional on-device Google ML Kit label scanner that filters out manufacturing dates (`MFG`, `MFD`, `PROD`, `PKD`) into editable drafts for manual confirmation.
- **Firebase web demo:** A browser-accessible build hosted on Firebase for quick testing and demonstration.

## Verification & Evaluation

- **Automated & Physical Testing:** Passed `flutter analyze`, unit/migration (`v1` to `v9`)/UI regression suites (`flutter test`), and **55 structured physical Android device checks (`R1–R55`)** on the signed release APK. Timed phone trials averaged **8 seconds** to add an item, **2 seconds** to record a discard, and **5 seconds** to fix a stock count.
- **ISO/IEC 25010 User Evaluation (`n = 31`):** Evaluated by 31 university students across 71 Likert items spanning nine quality areas, achieving an overall weighted mean of **4.58 / 5.00** (`SD = 0.51`, *Strongly Agree* across every area), led by **Performance Efficiency (4.62)** and **Reliability (4.61)**.

## Published Research Paper

Published in the *International Journal of Engineering Technology Research & Management (IJETRM)*, **Volume 10, Issue 12 (December 2026)**, Article 11, pp. 125–137 (ISSN: 2456-9348, CC BY 4.0):

- [Dedicated Article Page (IJETRM)](https://ijetrm.com/paper-detail/4300/)
- [Direct Paper PDF (IJETRM)](https://ijetrm.com/issues/files/ubndsecx-FRESHKEEP-10122611.pdf)
- [DOI: 10.5281/zenodo.25202454](https://doi.org/10.5281/zenodo.25202454)
- [Volume 10, Issue 12 (December 2026)](https://ijetrm.com/issue/?volume=December~2026)

## My role

Lead developer and first author (BSIT, College of Computer Studies, Misamis University; ORCID `0009-0003-7811-0429`), co-authored with faculty adviser **Princess Joy S. Macalisang**.
