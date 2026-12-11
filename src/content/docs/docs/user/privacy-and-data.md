---
title: Privacy and your data
description: What NARUZU stores on your device, and what leaves it.
sidebar:
  order: 19
---

## Your account and ride progress

Use the same account on each device. On builds with progress sync enabled, finished ride summaries sync automatically after you sign in and when you reconnect. The server stores a summary with the ride day, distance and duration. **Settings → Data** shows if ride changes are waiting to sync. If you delete an eligible local ride through Settings, its synced summary is queued for removal too.

| Data                                    | Where it is stored                                |
| --------------------------------------- | ------------------------------------------------- |
| Account details                         | On the NARUZU account server                      |
| Finished ride summaries                 | In your NARUZU account                            |
| Full recordings, photos and exports     | On the device where they were saved               |
| Saved routes, workouts and offline maps | On the device where you saved them in the beta    |
| Provider credentials                    | In the device's credential storage when available |
| Diagnostic file                         | On your device when you export it                 |

Keep a full backup if you want to move complete ride recordings to a new device. The Ride History screen on each device lists its local recordings. A synced summary contains the ride day, distance and duration.

## What connects to the internet

- Account sign-in, email verification, password reset and automatic progress sync.
- Place search, route search, map data and elevation. The services receive your request and the network address it comes from.
- Uploads to a service you connect, including finished trainer rides if you enable automatic uploads to Intervals.icu.

If your build offers **Permanently delete cloud account**, it removes the account's synced data and signs you out on your devices. You can manage local recordings in **Settings → Data**.
