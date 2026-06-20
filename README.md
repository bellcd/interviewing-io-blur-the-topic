# Blur the Topic — interviewing.io AI Interviewer

## Problem

Interviewing.io's AI interviewer feature has breadcrumbs in the header that show the chapter and problem name (e.g. \*Chapter 42: Topological Sort > DAG Path Reconstruction).
This can be a big hint to solving the problem, which you don't always want.

## Solution

This extension blurs the breadcrumb header so your interview practice stays honest.

## Use

The breadcrumb is blurred while you're on the interviewer page.
Click the extension's toolbar icon for an on/off toggle (state is saved across sessions and devices via `chrome.storage.sync`).

## Permissions

The extension requests only the `storage` permission. It's used to remember the on/off toggle across sessions and devices via `chrome.storage.sync`.

## Note: the breadcrumb sometimes doesn't appear at all

On some problems the topic breadcrumb is missing entirely — there's nothing in the header to blur. This appears to be interviewing.io's own behavior, not something this extension does: the behavior reproduces with the extension turned off, and seems to track with slightly slower page loads. Don't file this behavior as a bug against the extension — it's not something the extension can fix.
