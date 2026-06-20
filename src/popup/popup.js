const toggle = document.getElementById('toggle');
const statusElement = document.getElementById('status');

function render(enabled) {
  toggle.checked = enabled;
  statusElement.textContent = enabled
    ? 'On — the topic is blurred.'
    : 'Off — the topic is visible.';
}

chrome.storage.sync.get({ enabled: true }, ({ enabled }) =>
  render(enabled !== false),
);

toggle.addEventListener('change', () => {
  const enabled = toggle.checked;
  chrome.storage.sync.set({ enabled });
  render(enabled);
});
