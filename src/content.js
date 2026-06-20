/**
 * Blur the Topic — interviewing.io AI Interviewer
 *
 * Blurs the topic breadcrumb on the AI interviewer page so practice doesn't hand you the technique.
 * The page is a single-page app, so we re-apply on every DOM change.
 */
(() => {
  'use strict';

  const CONFIG = {
    urlPattern: /^https?:\/\/start\.interviewing\.io\/interview-ai\b/i,
    settingsButtonText: 'AI Interviewer Settings Page',
    blurClass: 'blur-the-topic-blurred',
  };

  let enabled = true;

  function onAiInterviewerPage() {
    return CONFIG.urlPattern.test(location.href);
  }

  // Unique anchor; the sidebar's plain "AI Interviewer" nav link is not a button.
  function findSettingsButton() {
    for (const button of document.getElementsByTagName('button')) {
      if (button.textContent.includes(CONFIG.settingsButtonText)) return button;
    }
    return null;
  }

  // The breadcrumb is the top bar's first child, a sibling of the settings button.
  // We target the container (not its links) so links rendered later are blurred too,
  // without depending on the page's volatile Tailwind classes, link targets, or the topic text.
  function findTopicBreadcrumb() {
    const settingsButton = findSettingsButton();
    const topBar = settingsButton?.parentElement;
    const breadcrumb = topBar?.firstElementChild;
    return breadcrumb && breadcrumb !== settingsButton ? breadcrumb : null;
  }

  function breadcrumbHasContent(breadcrumb) {
    return (
      breadcrumb.childElementCount > 0 || breadcrumb.textContent.trim() !== ''
    );
  }

  function removeBlurs() {
    for (const blurred of [
      ...document.getElementsByClassName(CONFIG.blurClass),
    ]) {
      blurred.classList.remove(CONFIG.blurClass);
    }
  }

  function blurElement(element) {
    element.classList.add(CONFIG.blurClass);
  }

  // Only blur once the breadcrumb has content: there's nothing to hide while it's empty,
  // and waiting avoids mutating the container before the app has populated it.
  // The observer re-runs us when the content lands.
  function blurTopicBreadcrumb() {
    const breadcrumb = findTopicBreadcrumb();
    if (breadcrumb && breadcrumbHasContent(breadcrumb)) blurElement(breadcrumb);
  }

  function refreshBlur() {
    removeBlurs();
    if (enabled && onAiInterviewerPage()) blurTopicBreadcrumb();
  }

  // Coalesce bursts of DOM mutations into a single refresh per animation frame.
  let refreshScheduled = false;
  function scheduleRefresh() {
    if (refreshScheduled) return;
    refreshScheduled = true;
    requestAnimationFrame(() => {
      refreshScheduled = false;
      refreshBlur();
    });
  }

  function startBlurringOnDomChanges() {
    if (!document.body) {
      requestAnimationFrame(startBlurringOnDomChanges);
      return;
    }
    // NOTE: This watches childList mutations throughout the subtree, but not characterData changes.
    // So a topic injected by mutating an existing text node's data (rather than inserting nodes) would be missed.
    // The breadcrumb starts as an empty <div>, so its first population must insert nodes and is covered.
    // A node reused across problem navigation could in theory be updated via characterData.
    // Add `characterData: true` if that ever shows up.
    new MutationObserver(scheduleRefresh).observe(document.body, {
      childList: true,
      subtree: true,
    });
    refreshBlur();
  }

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'sync' && 'enabled' in changes) {
      enabled = changes.enabled.newValue !== false;
      refreshBlur();
    }
  });

  chrome.storage.sync.get({ enabled: true }, (stored) => {
    enabled = stored.enabled !== false;
    startBlurringOnDomChanges();
  });
})();
