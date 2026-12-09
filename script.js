const promptForm = document.querySelector('#promptForm');
const promptInput = document.querySelector('#promptInput');
const demo = document.querySelector('#demo');
const demoTitle = document.querySelector('#demoTitle');
const demoText = document.querySelector('#demoText');
const resetButton = document.querySelector('#resetButton');

function createApp(prompt) {
  const text = prompt.trim();
  if (!text) {
    promptInput.focus();
    return;
  }

  const title = text.length > 48 ? `${text.slice(0, 48)}...` : text;
  demoTitle.textContent = title;
  demoText.textContent = 'Your AI Studio app brief is ready. Open AI Studio to start building it with Gemini.';
  demo.scrollIntoView({ behavior: 'smooth', block: 'center' });

  document.querySelector('.preview-card').animate([
    { transform: 'scale(.96)', opacity: .7 },
    { transform: 'scale(1)', opacity: 1 }
  ], { duration: 500, easing: 'cubic-bezier(.2,.8,.2,1)' });
}

promptForm.addEventListener('submit', (event) => {
  event.preventEvent?.();
  event.preventDefault();
  createApp(promptInput.value);
});

document.querySelectorAll('[data-prompt]').forEach((button) => {
  button.addEventListener('click', () => {
    promptInput.value = button.dataset.prompt;
    promptInput.focus();
  });
});

resetButton.addEventListener('click', () => {
  promptInput.value = '';
  demoTitle.textContent = 'What will you make?';
  demoText.textContent = 'Choose a prompt above or write your own idea.';
  promptInput.focus();
});
