---
name: Offline HTML updates
description: Browser constraints and safety rules for updating downloaded Study Desk copies.
---

A `file://` page cannot silently overwrite its original HTML on disk. Stage a verified update in browser storage and load it on a later open so the current session is not interrupted.

**Why:** Browsers sandbox local files and only allow writes through an explicit user action; replacing the page mid-session could also discard unsaved work.

**How to apply:** Keep the updater in the single HTML file, fetch only from the official repository, hash downloaded and cached HTML with SHA-256, and apply only after cache verification. Manual checks may bypass the daily interval, but require confirmation before reloading. Older copies without the updater require one manual replacement.
