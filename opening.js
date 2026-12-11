const hero = document.querySelector('.hero');
const opening = hero.querySelector('.hero-opening');
const motionButton = hero.querySelector('.hero-motion');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

function setMotionState(state, label) {
  hero.dataset.motion = state;
  motionButton.textContent = label;
}

async function playOpening() {
  opening.src ||= opening.dataset.src;
  if (opening.ended) opening.currentTime = 0;
  try {
    await opening.play();
    if (motionPreference.matches) opening.pause();
  } catch {
    setMotionState('still', '背景の映像を再生');
  }
}

opening.addEventListener('playing', () => setMotionState('playing', '背景の動きを止める'));
opening.addEventListener('pause', () => {
  if (!opening.ended) setMotionState('paused', '背景の映像を再生');
});
opening.addEventListener('ended', () => setMotionState('ended', '背景の映像をもう一度見る'));
opening.addEventListener('error', () => {
  setMotionState('still', '背景の映像を再生');
  motionButton.hidden = true;
});

motionButton.addEventListener('click', () => {
  if (!opening.paused) opening.pause();
  else playOpening();
});

motionPreference.addEventListener('change', () => {
  motionButton.hidden = motionPreference.matches;
  if (motionPreference.matches) {
    opening.pause();
    setMotionState('still', '背景の映像を再生');
  }
});

if (!motionPreference.matches) {
  motionButton.hidden = false;
  playOpening();
}
