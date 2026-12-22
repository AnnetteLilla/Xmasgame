// Start audio only after an explicit selection to respect browser autoplay rules.
const picker = document.getElementById('music');
const audio = document.getElementById('backgroundAudio');
const error = document.getElementById('musicError');
let revision = 0;

picker.value = 'off';
audio.volume = 0.45;

function stop() {
  audio.pause();
  audio.currentTime = 0;
}

function showError(request) {
  if (request !== revision || picker.value !== 'xmas') return;
  ++revision;
  picker.value = 'off';
  stop();
  error.hidden = false;
}

picker.addEventListener('change', () => {
  const request = ++revision;
  error.hidden = true;
  if (picker.value !== 'xmas') {
    stop();
    return;
  }
  if (audio.error) audio.load();
  audio.play().catch(() => showError(request));
});

audio.addEventListener('error', () => showError(revision));
