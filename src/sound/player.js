import { scheduleEffect } from "./effects";
import { BAR, scheduleBar } from "./music";

const MUSIC_VOLUME = 0.2;
const EFFECTS_VOLUME = 0.6;

let context = null;
let musicOutput;
let effectsOutput;
let enabled = true;
let nextBar = 0;
let nextBarAt = 0;

function start() {
  context = new AudioContext();
  musicOutput = context.createGain();
  musicOutput.gain.value = MUSIC_VOLUME;
  effectsOutput = context.createGain();
  effectsOutput.gain.value = EFFECTS_VOLUME;

  // Takes the edge off the oscillators, plus a quiet echo for warmth.
  const soften = context.createBiquadFilter();
  soften.type = "lowpass";
  soften.frequency.value = 2600;
  const echo = context.createDelay();
  echo.delayTime.value = 0.32;
  const echoVolume = context.createGain();
  echoVolume.gain.value = 0.22;
  musicOutput.connect(soften).connect(context.destination);
  soften.connect(echo).connect(echoVolume).connect(context.destination);
  effectsOutput.connect(context.destination);

  nextBarAt = context.currentTime + 0.3;
  setInterval(queueMusic, 500);
  document.addEventListener("visibilitychange", syncPlayback);
}

// Stays a little over one bar ahead, so the tune never waits on a busy page.
function queueMusic() {
  if (context.state !== "running") return;
  while (nextBarAt < context.currentTime + 1.5) {
    scheduleBar(context, musicOutput, nextBar, nextBarAt);
    nextBar += 1;
    nextBarAt += BAR;
  }
}

function syncPlayback() {
  if (enabled && !document.hidden) context.resume();
  else context.suspend();
}

// Browsers only allow sound after a click or key press, so call this from one.
export function unlock() {
  if (!enabled) return;
  if (!context) start();
  if (context.state !== "running") syncPlayback();
}

export function setEnabled(value) {
  enabled = value;
  if (context) syncPlayback();
}

export function play(name) {
  if (enabled && context) scheduleEffect(context, effectsOutput, name);
}
