// Original pixel art for the farm, drawn once into small canvases.

export function makeCanvas(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

// Seeded, so the scene looks the same on every visit.
export function makeRandom(seed) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function fromRows(rows, palette) {
  const canvas = makeCanvas(rows[0].length, rows.length);
  const ctx = canvas.getContext("2d");
  rows.forEach((row, y) =>
    [...row].forEach((key, x) => {
      if (key === ".") return;
      ctx.fillStyle = palette[key];
      ctx.fillRect(x, y, 1, 1);
    }),
  );
  return canvas;
}

function flip(source) {
  const canvas = makeCanvas(source.width, source.height);
  const ctx = canvas.getContext("2d");
  ctx.scale(-1, 1);
  ctx.drawImage(source, -source.width, 0);
  return canvas;
}

function makeTree(seed) {
  const random = makeRandom(seed);
  const canvas = makeCanvas(38, 50);
  const ctx = canvas.getContext("2d");
  const blobs = [
    [19, 13, 11],
    [10, 20, 9],
    [28, 20, 9],
    [19, 25, 11],
  ];
  const blobAt = (x, y) =>
    blobs.filter(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r).pop();

  ctx.fillStyle = "#4a2c1c";
  ctx.fillRect(15, 30, 9, 19);
  ctx.fillRect(13, 47, 13, 3);
  ctx.fillStyle = "#7d4f31";
  ctx.fillRect(16, 30, 6, 18);
  ctx.fillStyle = "#99663f";
  ctx.fillRect(17, 30, 2, 17);

  for (let y = 0; y < 38; y++) {
    for (let x = 0; x < 38; x++) {
      const blob = blobAt(x, y);
      if (!blob) continue;
      const edge =
        !blobAt(x - 1, y) ||
        !blobAt(x + 1, y) ||
        !blobAt(x, y - 1) ||
        !blobAt(x, y + 1);
      const [cx, cy, r] = blob;
      const light =
        (-0.5 * (x - cx) - 0.85 * (y - cy)) / r + (random() - 0.5) * 0.35;
      ctx.fillStyle = edge
        ? "#1f4d2b"
        : light > 0.45
          ? "#8cc751"
          : light > -0.05
            ? "#5fa344"
            : light > -0.5
              ? "#41833b"
              : "#2f6833";
      ctx.fillRect(x, y, 1, 1);
    }
  }
  [
    [12, 17],
    [24, 12],
    [29, 23],
    [17, 27],
    [8, 23],
  ].forEach(([x, y]) => {
    ctx.fillStyle = "#8f1f1c";
    ctx.fillRect(x, y, 3, 3);
    ctx.fillStyle = "#e2483d";
    ctx.fillRect(x, y, 2, 2);
  });
  return canvas;
}

function makeHouse() {
  const canvas = makeCanvas(52, 56);
  const ctx = canvas.getContext("2d");
  const box = (color, x, y, width, height) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  };
  box("#4a2a1c", 36, 2, 9, 16);
  box("#a5614a", 37, 3, 7, 15);
  box("#4a2a1c", 5, 26, 42, 30);
  box("#f3e3c3", 6, 26, 40, 29);
  for (let y = 31; y < 55; y += 5) box("#dcc69c", 6, y, 40, 1);
  for (let y = 0; y < 20; y++) {
    const inset = Math.max(0, Math.round((19 - y) * 0.75));
    box("#4d110e", inset, 8 + y, 52 - 2 * inset, 1);
    box(
      y % 5 === 4 ? "#5e1512" : y % 5 === 0 ? "#a63a32" : "#8a2620",
      inset + 1,
      8 + y,
      50 - 2 * inset,
      1,
    );
  }
  box("#4a2a1c", 11, 37, 11, 19);
  box("#8b5a36", 12, 38, 9, 18);
  box("#6f4527", 16, 38, 1, 18);
  box("#e9c46a", 19, 47, 1, 2);
  box("#4a2a1c", 28, 35, 13, 11);
  box("#8fd0ee", 29, 36, 11, 9);
  box("#4a2a1c", 34, 36, 1, 9);
  box("#4a2a1c", 29, 40, 11, 1);
  box("#c0392f", 28, 46, 13, 2);
  return canvas;
}

export function makeCloud(width) {
  const canvas = makeCanvas(width, 14);
  const ctx = canvas.getContext("2d");
  const blobs = [
    [width * 0.25, 9, 5],
    [width * 0.5, 7, 7],
    [width * 0.75, 9, 5],
  ];
  for (let y = 0; y < 14; y++) {
    for (let x = 0; x < width; x++) {
      const inside = blobs.some(
        ([cx, cy, r]) => (x - cx) ** 2 / 2.2 + (y - cy) ** 2 <= r * r,
      );
      if (!inside || y > 12) continue;
      ctx.fillStyle = y > 9 ? "#d5ebf4" : "#ffffff";
      ctx.fillRect(x, y, 1, 1);
    }
  }
  return canvas;
}

const henColors = {
  w: "#fffaf0",
  s: "#dccbb2",
  r: "#d13b32",
  k: "#241615",
  y: "#eba52f",
};
const hen = [
  "......rr...",
  ".....wwww..",
  "w....wwkwyy",
  "ww...wwwwr.",
  "wwwwwwwww..",
  "wwwwsswww..",
  ".wwwwwwws..",
  "..sssssss..",
];
const henRight = [
  fromRows([...hen, "...y..y....", "...yy.yy..."], henColors),
  fromRows([...hen, "..y....y...", "..yy...yy.."], henColors),
];

const butterfly = (color) => [
  fromRows(["pp.pp", "ppkpp", ".pkp."], { p: color, k: "#241615" }),
  fromRows(["..p..", ".pkp.", "..k.."], { p: color, k: "#241615" }),
];

export const sprites = {
  trees: [makeTree(7), makeTree(21)],
  house: makeHouse(),
  hen: { 1: henRight, "-1": henRight.map(flip) },
  butterflies: [
    butterfly("#f08a3c"),
    butterfly("#b77be0"),
    butterfly("#fff3b0"),
  ],
  heart: fromRows([".r.r.", "rrrrr", "rrrrr", ".rrr.", "..r.."], {
    r: "#e2483d",
  }),
};

// Four growth stages for each crop. (x, y) is the point where it meets the soil.
const crops = [
  { ripe: "#e2483d", shade: "#a32720" }, // tomato
  { ripe: "#f0912d", shade: "#b85f14" }, // pumpkin
  { ripe: "#f7cf46", shade: "#7a4a1e" }, // sunflower
  { ripe: "#5b7be0", shade: "#3a4fa8" }, // blueberry
];
export const cropKinds = crops.length;
export const cropColor = (kind) => crops[kind].ripe;

export function drawCrop(ctx, kind, stage, x, y) {
  const { ripe, shade } = crops[kind];
  const box = (color, dx, dy, width, height) => {
    ctx.fillStyle = color;
    ctx.fillRect(x + dx, y + dy, width, height);
  };
  const leaf = "#4f9a3a";
  const dark = "#2f6b2c";
  if (stage === 0) {
    box("#e8d3a2", -2, -2, 1, 1);
    box("#e8d3a2", 1, -1, 1, 1);
  } else if (stage === 1) {
    box(dark, 0, -3, 1, 3);
    box("#7cc24d", -2, -4, 2, 1);
    box("#7cc24d", 1, -5, 2, 1);
  } else if (kind === 1) {
    box(dark, -5, -3, 10, 3);
    box(leaf, -4, -4, 4, 2);
    box(leaf, 1, -4, 4, 2);
    if (stage === 3) {
      box(shade, -4, -7, 8, 7);
      box(ripe, -3, -7, 6, 6);
      box("#ffb95e", -2, -6, 1, 4);
      box(dark, 0, -9, 1, 2);
    }
  } else if (kind === 2) {
    const height = stage === 3 ? 12 : 8;
    box(dark, 0, -height, 1, height);
    box(leaf, -3, -4, 3, 2);
    box(leaf, 1, -6, 3, 2);
    if (stage === 3) {
      box(ripe, -3, -15, 7, 5);
      box(ripe, -2, -16, 5, 7);
      box(shade, -1, -14, 3, 3);
    }
  } else {
    box(dark, -3, -9, 6, 9);
    box(dark, -5, -7, 10, 6);
    box(leaf, -2, -8, 4, 6);
    box(leaf, -4, -6, 8, 4);
    box("#7cc24d", -3, -6, 2, 1);
    box("#7cc24d", 0, -8, 2, 1);
    box("#7cc24d", 2, -4, 2, 1);
    if (stage === 3) {
      [
        [-4, -6],
        [1, -8],
        [-1, -4],
        [2, -3],
      ].forEach(([dx, dy]) => {
        box(shade, dx, dy, 3, 3);
        box(ripe, dx, dy, 2, 2);
      });
    }
  }
}
