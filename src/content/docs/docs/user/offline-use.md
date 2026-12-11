---
title: Offline use and offline maps
description: What works without internet, how to prepare the web app, and offline regional maps on desktop.
sidebar:
  order: 14
---

## Internet and ride access

The hosted beta needs internet to sign in and start a ride, even with the virtual trainer or a saved GPX. The app can cache menus, artwork and prepared scenery. The cache reduces downloads when you use a route again.

An internet connection is also needed to:

- Find a new Quick Ride and fetch new terrain or mapped scenery.
- Sync finished ride summaries to your account.
- Upload activities to a connected service.

You can export an existing local FIT file without contacting an activity provider if you already have the ride open. Keep a local backup of your full recordings.

## Offline maps (desktop app)

**Settings, Data, Offline maps** lets you download a region once so Quick Ride and real-world scenery work without the map services. Maps stay on your computer, and preparing a map needs more disk space than the download itself. Buttons: **Download routing and scenery**, **Update scenery map**, **Remove offline maps**. The panel only appears where the feature is supported.

Large regions are slow and big. Measured on one very large regional extract, indexing took minutes and the finished map took hundreds of megabytes. A whole-country download of the largest region was **never indexed end to end**, so its disk and time figures are estimates. Very dense areas can exceed query limits and report "too much detail" even offline.

**Not yet verified:** offline maps and built-in route search in an installed copy, and offline use of the installed app (the project's known-issues list says so).
