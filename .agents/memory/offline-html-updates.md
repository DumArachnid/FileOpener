---
name: Offline HTML updates
description: Browser constraints and safety rules for updating downloaded Study Desk copies.
---

A `file://` page cannot silently overwrite its original HTML on disk. Stage a verified update in browser storage and load it on a later open so the current session is not interrupted. Give each workspace HTML release an increasing embedded version so an older browser cache cannot replace a newer file the user downloaded.

**Why:** Browsers sandbox local files and only allow writes through an explicit user action; replacing the page mid-session could also discard unsaved work. A cache without a comparable release version can otherwise override a freshly downloaded file.

**How to apply:** Keep the updater in the single HTML file, increase its embedded release version on each edit, fetch only from the official repository, hash downloaded and cached HTML with SHA-256, and apply only when the cached version is newer and verified. Manual checks may bypass the daily interval, but require confirmation before reloading. Copies predating versioned updates need one manual replacement.
