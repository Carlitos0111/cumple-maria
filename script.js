'use strict';

const invitation = document.querySelector('#invitation');
const seal = document.querySelector('#open-letter');
const sparks = document.querySelector('#opening-sparks');
const reading = document.querySelector('#reading');
const letter = document.querySelector('.letter');
const letterTitle = document.querySelector('#letter-title');
const celebration = document.querySelector('#celebration');
const reopen = document.querySelector('#reopen');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const music = document.querySelector('#background-music');
const musicToggle = document.querySelector('#music-toggle');
const musicStatus = document.querySelector('#music-status');
let musicRequested = false;
let musicShouldPlay = false;
let lastMusicTime = 0;

const celebrationObserver = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting || reading.hidden) return;
  celebration.classList.add('is-celebrating');
  celebrationObserver.unobserve(celebration);
}, { threshold: 0.25 });

function scatterGold() {
  const fragments = document.createDocumentFragment();
  for (let index = 0; index < 22; index += 1) {
    const spark = document.createElement('i');
    const angle = index * Math.PI * 2 / 22;
    const distance = 65 + Math.random() * Math.min(150, innerWidth * 0.3);
    spark.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
    spark.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);
    spark.style.setProperty('--size', `${2 + Math.random() * 4}px`);
    spark.style.setProperty('--delay', `${Math.random() * 165}ms`);
    fragments.append(spark);
  }
  sparks.replaceChildren(fragments);
}

function showLetter() {
  invitation.hidden = true;
  reading.hidden = false;
  moveMusicToggle(letter);
  sparks.replaceChildren();
  window.scrollTo(0, 0);
  letterTitle.focus({ preventScroll: true });
  celebrationObserver.observe(celebration);
}

seal.addEventListener('click', () => {
  if (seal.getAttribute('aria-expanded') === 'true') return;
  seal.setAttribute('aria-expanded', 'true');
  if (!musicRequested) playMusic();
  if (reducedMotion.matches) {
    showLetter();
    return;
  }

  scatterGold();
  invitation.classList.add('opening');
  window.setTimeout(() => invitation.classList.add('leaving'), 790);
  window.setTimeout(showLetter, 1020);
});

reopen.addEventListener('click', (event) => {
  celebrationObserver.unobserve(celebration);
  celebration.classList.remove('is-celebrating');
  reading.hidden = true;
  invitation.classList.remove('opening', 'leaving');
  invitation.hidden = false;
  moveMusicToggle(invitation);
  seal.setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);
  if (event.detail === 0) seal.focus({ preventScroll: true });
});

function moveMusicToggle(frame) {
  if (musicToggle.parentElement === frame) return;
  const focused = document.activeElement === musicToggle;
  frame.prepend(musicToggle);
  if (focused) musicToggle.focus({ preventScroll: true });
}

function syncMusicControl() {
  const active = !music.paused && !music.ended && !music.error;
  const label = active ? 'Pausar música de fondo' : 'Reproducir música de fondo';
  musicToggle.classList.toggle('is-active', active);
  if (!active) musicToggle.classList.remove('is-playing');
  musicToggle.setAttribute('aria-label', label);
  musicToggle.title = label;
}

function playMusic() {
  if (!musicRequested) music.volume = 0.25;
  musicRequested = true;
  musicShouldPlay = true;
  if (music.error) music.load();

  musicStatus.textContent = '';
  // Keep play() in the click handler's call stack for browsers that require activation.
  music.play()?.catch((error) => {
    if (error.name === 'AbortError' || (!music.paused && !music.error)) return;
    musicShouldPlay = false;
    syncMusicControl();
    musicStatus.textContent = music.error
      ? 'La música de fondo no está disponible.'
      : 'Tocá el botón musical para volver a intentar la reproducción.';
  });
  syncMusicControl();
}

musicToggle.addEventListener('click', () => {
  if (music.paused || music.ended || music.error) {
    playMusic();
  } else {
    musicShouldPlay = false;
    music.pause();
    syncMusicControl();
  }
});

music.addEventListener('play', syncMusicControl);
music.addEventListener('pause', syncMusicControl);
music.addEventListener('ended', syncMusicControl);
music.addEventListener('timeupdate', () => {
  if (music.currentTime > 1) lastMusicTime = music.currentTime;
});
music.addEventListener('seeked', () => {
  // Some media engines return to zero at the loop boundary without resuming.
  const looped = music.currentTime < 0.25 && lastMusicTime > music.duration - 1;
  if (looped) {
    lastMusicTime = 0;
    if (musicShouldPlay && music.paused) playMusic();
  }
});
music.addEventListener('playing', () => {
  syncMusicControl();
  musicToggle.classList.add('is-playing');
});
music.addEventListener('waiting', () => musicToggle.classList.remove('is-playing'));
music.addEventListener('error', () => {
  musicShouldPlay = false;
  syncMusicControl();
  if (musicRequested) musicStatus.textContent = 'La música de fondo no está disponible.';
});

musicToggle.hidden = false;
syncMusicControl();
