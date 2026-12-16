---
name: Feature request
about: Suggest a new privacy tool or improvement
title: ''
labels: enhancement
assignees: ''
---

## Problem

What privacy or sharing pain does this solve?

## Proposed idea

Describe the new tool or change in plain language.

## Client-side constraint

LocalScrub must stay 100% client-side: zero upload of user files, and no tracking.

- Can this run entirely in the browser?
- Does it need any new network requests? If yes, what and why?
- Would it need new WASM / assets served same-origin under CSP `default-src 'self'`?

## Suggested UX

- Entry route (example: `/scrub-…`):
- Inputs (file types, paste, text):
- Outputs (download, clipboard, copyable text):

## Alternatives considered

What do you do today instead?
