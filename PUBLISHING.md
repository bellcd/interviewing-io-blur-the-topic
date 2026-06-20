# Publishing & distributing

## 1. Test locally first

## 2. Build the upload package

```bash
npm run build
```

## 3. Chrome Web Store

4. **Privacy** tab:
   - _Single purpose_: Blurs the topic breadcrumb on the interviewing.io AI interviewer so users practice without being shown the technique.
   - _Permission justification_ — `storage`: Remembers the user's on/off toggle.
   - _Host permission justification_ — The content script runs only on `https://start.interviewing.io/*`. It matches the whole host instead of just `/interview-ai` so the blur works without a full page reload regardless of how the user got to that page (interviewing.io uses client-side navigation). It only toggles a CSS class on one header element and accesses no page data.
   - _Data usage_: this extension collects **no** user data; declare accordingly.

**Summary**

```
Blurs the topic breadcrumb on interviewing.io's AI Interviewer — a hint you didn't ask for that gives away the technique.
```

**Detailed description:**

```
PROBLEM
interviewing.io's AI Interviewer shows the topic in a breadcrumb at the top of the page, e.g.:

   AI Interviewer | Book
   Chapter 38: Sliding Windows
   Longest Repeated Substring

That's a hint you didn't ask for — seeing "Sliding Windows" gives away the technique before you've started.

SOLUTION
Blur the hint, so practice stays closer to a real interview.

HOW IT WORKS
• Blurs the breadcrumb automatically on the AI Interviewer page.
• Click the toolbar icon to toggle it off/on. Your choice is saved and synced across devices.

PRIVACY
• One permission (storage), used only for the toggle.
• Runs only on start.interviewing.io.
• Collects no data.

GOOD TO KNOW
Some problems show no breadcrumb at all — then there's nothing to blur. That's the site's behavior, not the extension.

Not affiliated with interviewing.io.
```
