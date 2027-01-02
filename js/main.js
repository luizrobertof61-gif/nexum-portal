const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
}

menuButton.addEventListener('click', () => {
  const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isExpanded));
  navigation.classList.toggle('is-open', !isExpanded);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

document.querySelector('#current-year').textContent = new Date().getFullYear();


const assistantLauncher = document.querySelector('.assistant-launcher');
const assistantPanel = document.querySelector('#nexum-assistant');
function setAssistantOpen(open) {
  assistantPanel.classList.toggle('is-open', open);
  assistantLauncher.setAttribute('aria-expanded', String(open));
  if (open) {
    const input = document.querySelector('#adventurer-access-code:not(:disabled)');
    if (input) input.focus({ preventScroll: true });
  }
}
assistantLauncher.addEventListener('click', () => {
  setAssistantOpen(assistantLauncher.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') setAssistantOpen(false);
});
