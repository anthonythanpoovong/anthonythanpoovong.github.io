// Original sound effects. Each is a few short tones: [wave, from Hz, to Hz, delay s, length s, volume].
export const effects = {
  move: [["square", 520, 620, 0, 0.08, 0.16]],
  open: [
    ["square", 523, 523, 0, 0.07, 0.15],
    ["square", 784, 784, 0.07, 0.13, 0.15],
  ],
  back: [
    ["square", 587, 587, 0, 0.07, 0.14],
    ["square", 392, 392, 0.07, 0.12, 0.14],
  ],
  toggle: [["triangle", 330, 494, 0, 0.09, 0.3]],
  error: [["square", 196, 165, 0, 0.18, 0.16]],
  plant: [
    ["triangle", 180, 90, 0, 0.09, 0.35],
    ["triangle", 260, 330, 0.08, 0.07, 0.35],
  ],
  water: [
    ["sine", 900, 500, 0, 0.09, 0.3],
    ["sine", 1100, 620, 0.08, 0.09, 0.28],
    ["sine", 840, 460, 0.17, 0.12, 0.25],
  ],
  harvest: [
    ["square", 659, 659, 0, 0.06, 0.13],
    ["square", 880, 880, 0.06, 0.06, 0.13],
    ["square", 1319, 1319, 0.12, 0.16, 0.13],
  ],
  tree: [
    ["sawtooth", 150, 70, 0, 0.12, 0.2],
    ["triangle", 1500, 700, 0.05, 0.1, 0.12],
    ["triangle", 1200, 500, 0.14, 0.12, 0.1],
  ],
  hen: [
    ["square", 700, 980, 0, 0.05, 0.16],
    ["square", 980, 620, 0.05, 0.09, 0.16],
    ["square", 760, 1040, 0.18, 0.06, 0.16],
    ["square", 1040, 600, 0.24, 0.12, 0.16],
  ],
  house: [
    ["triangle", 140, 110, 0, 0.07, 0.35],
    ["triangle", 140, 110, 0.14, 0.09, 0.35],
  ],
  sun: [
    ["sine", 392, 392, 0, 0.18, 0.3],
    ["sine", 587, 587, 0.12, 0.2, 0.3],
    ["sine", 784, 784, 0.24, 0.4, 0.3],
  ],
};

export function scheduleEffect(context, output, name) {
  effects[name].forEach(([type, from, to, delay, length, volume]) => {
    const start = context.currentTime + delay;
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(from, start);
    oscillator.frequency.exponentialRampToValueAtTime(to, start + length);
    envelope.gain.setValueAtTime(volume, start);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + length);
    oscillator.connect(envelope).connect(output);
    oscillator.start(start);
    oscillator.stop(start + length);
  });
}
