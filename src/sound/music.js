// "Morning on the Farm": an original 16-bar loop, written as notes and played by
// two soft oscillators and a bass. Each melody entry is [note, beats]; "-" is a rest.
const BEAT = 60 / 92;
export const BAR = BEAT * 4;

const song = [
  // [chord, melody]
  [
    "D3 F#3 A3",
    [
      ["F#5", 1],
      ["A5", 1],
      ["D5", 1.5],
      ["E5", 0.5],
    ],
  ],
  [
    "A2 E3 C#4",
    [
      ["E5", 1],
      ["C#5", 1],
      ["A4", 2],
    ],
  ],
  [
    "B2 F#3 D4",
    [
      ["D5", 1],
      ["F#5", 0.5],
      ["E5", 0.5],
      ["D5", 1],
      ["B4", 1],
    ],
  ],
  [
    "G2 D3 B3",
    [
      ["B4", 1],
      ["D5", 1],
      ["G5", 2],
    ],
  ],
  [
    "D3 F#3 A3",
    [
      ["A5", 1.5],
      ["G5", 0.5],
      ["F#5", 1],
      ["D5", 1],
    ],
  ],
  [
    "A2 E3 C#4",
    [
      ["E5", 1],
      ["F#5", 0.5],
      ["E5", 0.5],
      ["C#5", 2],
    ],
  ],
  [
    "G2 D3 B3",
    [
      ["D5", 0.5],
      ["E5", 0.5],
      ["G5", 1],
      ["B4", 1],
      ["D5", 1],
    ],
  ],
  [
    "A2 E3 C#4",
    [
      ["E5", 3],
      ["-", 1],
    ],
  ],
  [
    "G2 D3 B3",
    [
      ["B5", 1.5],
      ["A5", 0.5],
      ["G5", 1],
      ["D5", 1],
    ],
  ],
  [
    "A2 E3 C#4",
    [
      ["C#5", 0.5],
      ["E5", 0.5],
      ["A5", 2],
      ["-", 1],
    ],
  ],
  [
    "F#2 C#3 A3",
    [
      ["A5", 1],
      ["F#5", 1],
      ["C#5", 1],
      ["E5", 1],
    ],
  ],
  [
    "B2 F#3 D4",
    [
      ["D5", 2.5],
      ["-", 1.5],
    ],
  ],
  [
    "G2 D3 B3",
    [
      ["G5", 0.5],
      ["A5", 0.5],
      ["B5", 1],
      ["D5", 1],
      ["G5", 1],
    ],
  ],
  [
    "D3 F#3 A3",
    [
      ["F#5", 1.5],
      ["E5", 0.5],
      ["D5", 2],
    ],
  ],
  [
    "E3 G3 B3",
    [
      ["E5", 1],
      ["G5", 1],
      ["B4", 1],
      ["E5", 1],
    ],
  ],
  [
    "A2 E3 C#4",
    [
      ["E5", 0.5],
      ["C#5", 0.5],
      ["A4", 1.5],
      ["-", 1.5],
    ],
  ],
];
export const BARS = song.length;

const SEMITONES = {
  C: 0,
  "C#": 1,
  D: 2,
  E: 4,
  F: 5,
  "F#": 6,
  G: 7,
  A: 9,
  B: 11,
};
export function frequency(note) {
  const semitone =
    SEMITONES[note.slice(0, -1)] + 12 * (Number(note.slice(-1)) + 1);
  return 440 * 2 ** ((semitone - 69) / 12);
}

function pluck(context, output, { type, note, start, length, volume }) {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency(note);
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(volume, start + 0.015);
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + length);
  oscillator.connect(envelope).connect(output);
  oscillator.start(start);
  oscillator.stop(start + length);
}

export function scheduleBar(context, output, index, start) {
  const [chord, melody] = song[index % BARS];
  const [root, third, fifth] = chord.split(" ");

  pluck(context, output, {
    type: "sine",
    note: root,
    start,
    length: BEAT * 2,
    volume: 0.5,
  });
  pluck(context, output, {
    type: "sine",
    note: root,
    start: start + BEAT * 2,
    length: BEAT * 2,
    volume: 0.4,
  });
  [third, fifth, third, fifth, third, fifth, third].forEach((note, i) =>
    pluck(context, output, {
      type: "triangle",
      note,
      start: start + BEAT * 0.5 * (i + 1),
      length: 0.5,
      volume: 0.13,
    }),
  );

  let at = start;
  melody.forEach(([note, beats]) => {
    if (note !== "-") {
      const length = beats * BEAT + 0.35;
      pluck(context, output, {
        type: "triangle",
        note,
        start: at,
        length,
        volume: 0.34,
      });
      pluck(context, output, {
        type: "square",
        note,
        start: at,
        length: length * 0.5,
        volume: 0.035,
      });
    }
    at += beats * BEAT;
  });
}
