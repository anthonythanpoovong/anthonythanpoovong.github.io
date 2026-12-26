import { readScale } from "../scale";
import {
  cropColor,
  cropKinds,
  drawCrop,
  makeCanvas,
  makeCloud,
  makeRandom,
  sprites,
} from "./sprites";

const FRAME = 100; // ms. Pixel art moves in steps, and ten a second is easy on batteries.
const TILE = { width: 16, height: 11, rows: 2 };
const TICKS_PER_STAGE = { dry: 80, watered: 25 };
const RIPE = 3;

export function createScene(canvas, { onHarvest, onSound, still }) {
  const ctx = canvas.getContext("2d");
  const random = makeRandom(11);
  const between = (low, high) => low + random() * (high - low);

  let width, height, scale, backdrop, ground, tiles, trees, house, sun;
  let night = false;
  let tick = 0;
  let pointer = null;
  let bits = []; // short-lived things: leaves, water drops, hearts, harvested crops
  const planted = new Map(); // survives a resize
  const clouds = [34, 26, 42, 30].map((size, i) => ({
    image: makeCloud(size),
    at: i / 4,
    y: 6 + i * 11,
    speed: 0.05 + i * 0.02,
  }));
  const hens = [0.12, 0.55, 0.86].map((at) => ({
    at,
    x: 0,
    dir: 1,
    rest: 20,
    hop: 0,
  }));
  const butterflies = sprites.butterflies.map((frames) => ({
    frames,
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
  }));
  const stars = Array.from({ length: 70 }, () => [
    random(),
    random() * 0.55,
    random() * 20,
  ]);
  const fireflies = Array.from({ length: 16 }, () => [
    random(),
    random(),
    random() * 60,
  ]);

  function layout() {
    scale = (window.innerWidth < 700 ? 3 : 4) * readScale();
    width = Math.ceil(document.documentElement.clientWidth / scale);
    height = Math.ceil(window.innerHeight / scale);
    canvas.width = width;
    canvas.height = height;
    // Sized in whole art pixels, so the browser never stretches it.
    canvas.style.width = `${width * scale}px`;
    canvas.style.height = `${height * scale}px`;
    ground = Math.round(height * 0.64);
    sun = { x: Math.round(width * 0.07) + 6, y: 16, r: 9 };
    house = { x: width - 58, y: ground - 42, puff: 0 };
    trees = [
      { image: sprites.trees[0], x: 4, y: ground - 40, shake: 0 },
      { image: sprites.trees[1], x: 36, y: ground - 32, shake: 0 },
      { image: sprites.trees[1], x: width - 92, y: ground - 34, shake: 0 },
    ];
    const columns = Math.floor((width - 12) / TILE.width);
    const left = Math.round((width - columns * TILE.width) / 2);
    const top = height - 14 - TILE.rows * TILE.height;
    tiles = [];
    for (let row = 0; row < TILE.rows; row++) {
      for (let column = 0; column < columns; column++) {
        tiles.push({
          key: `${row}:${column}`,
          x: left + column * TILE.width,
          y: top + row * TILE.height,
        });
      }
    }
    tiles.forEach(({ key }, i) => {
      if (!planted.has(key))
        planted.set(
          key,
          i % 5 === 3
            ? null
            : {
                kind: (i * 7) % cropKinds,
                age: Math.floor(random() * 4) * TICKS_PER_STAGE.dry,
                wet: false,
              },
        );
    });
    hens.forEach((bird) => {
      bird.x = bird.at * width;
    });
    butterflies.forEach((fly) =>
      Object.assign(fly, {
        x: between(0, width),
        y: between(20, ground),
        tx: between(0, width),
        ty: between(20, ground),
      }),
    );
    paintBackdrop();
  }

  // Everything that never moves.
  function paintBackdrop() {
    const scatter = makeRandom(3);
    backdrop = makeCanvas(width, height);
    const c = backdrop.getContext("2d");
    const box = (color, x, y, w, h) => {
      c.fillStyle = color;
      c.fillRect(Math.round(x), Math.round(y), w, h);
    };
    ["#79c3ea", "#8fd0ee", "#a9ddf2", "#c8ebf3"].forEach((color, i) =>
      box(color, 0, (ground * i) / 4, width, Math.ceil(ground / 4) + 1),
    );
    [
      ["#8fc7a0", 34, 0.028, 9],
      ["#74b56b", 18, 0.045, 7],
    ].forEach(([color, lift, frequency, swell], layer) => {
      for (let x = 0; x < width; x++) {
        const y =
          ground -
          lift -
          Math.round(
            Math.sin(x * frequency + layer * 2) * swell +
              Math.sin(x * frequency * 2.3) * 3,
          );
        box(color, x, y, 1, ground - y);
      }
    });
    box("#6fae45", 0, ground, width, height - ground);
    box("#8cc751", 0, ground, width, 2);
    for (let i = 0; i < (width * (height - ground)) / 70; i++) {
      const x = scatter() * width;
      const y = ground + 4 + scatter() * (height - ground - 6);
      const pick = scatter();
      if (pick < 0.55) {
        box("#5a9638", x, y, 1, 2);
        box("#5a9638", x + 2, y - 1, 1, 3);
      } else if (pick < 0.9) box("#86c356", x, y, 3, 1);
      else {
        box(["#fffaf0", "#f7cf46", "#e88fb0"][i % 3], x, y, 2, 2);
        box("#5a9638", x, y + 2, 1, 1);
      }
    }
    for (let x = 2; x < width; x += 11) {
      box("#5b3822", x, ground + 5, 3, 10);
      box("#a87448", x, ground + 5, 2, 9);
    }
    box("#5b3822", 0, ground + 10, width, 1);
    [8, 12].forEach((y) => box("#b98455", 0, ground + y - 1, width, 2));
  }

  const add = (bit) =>
    bits.push({ vx: 0, vy: 0, gravity: 0, life: 12, ...bit });
  const splash = (x, y, color, count) => {
    for (let i = 0; i < count; i++)
      add({
        x,
        y,
        color,
        vx: between(-1.4, 1.4),
        vy: between(-2.2, -0.6),
        gravity: 0.35,
        life: 9,
      });
  };
  const stageOf = (crop) =>
    Math.min(RIPE, Math.floor(crop.age / TICKS_PER_STAGE.dry));

  // What sits under a point, nearest first.
  function hit(x, y) {
    const within = (left, top, w, h) =>
      x >= left && x < left + w && y >= top && y < top + h;
    const bird = hens.find((item) => within(item.x - 2, height - 15, 15, 15));
    if (bird) return { type: "hen", bird };
    const tile = tiles.find((item) =>
      within(item.x, item.y, TILE.width, TILE.height),
    );
    if (tile) return { type: "tile", tile };
    if (within(house.x, house.y, 52, 56)) return { type: "house" };
    const tree = trees.find((item) => within(item.x + 2, item.y, 34, 48));
    if (tree) return { type: "tree", tree };
    if (Math.hypot(x - sun.x, y - sun.y) < sun.r + 4) return { type: "sun" };
    return null;
  }

  function tendTile(tile) {
    const x = tile.x + TILE.width / 2;
    const y = tile.y + 8;
    const crop = planted.get(tile.key);
    if (!crop) {
      onSound("plant");
      planted.set(tile.key, {
        kind: Math.floor(random() * cropKinds),
        age: 0,
        wet: false,
      });
      splash(x, y, "#6f452d", 5);
    } else if (stageOf(crop) === RIPE) {
      planted.set(tile.key, null);
      splash(x, y - 6, cropColor(crop.kind), 8);
      add({ x: x - 2, y: y - 10, image: sprites.heart, vy: -1, life: 10 });
      onHarvest();
      onSound("harvest");
    } else {
      crop.wet = true;
      onSound("water");
      splash(x, y - 8, "#8fd0ee", 7);
    }
  }

  const actions = {
    sun: () => {
      night = !night;
    },
    tile: ({ tile }) => tendTile(tile),
    hen: ({ bird }) => {
      bird.hop = 6;
      add({
        x: bird.x + 3,
        y: height - 20,
        image: sprites.heart,
        vy: -0.8,
        life: 12,
      });
    },
    house: () => {
      house.puff = 30;
    },
    tree: ({ tree }) => {
      tree.shake = 8;
      for (let i = 0; i < 9; i++)
        add({
          x: tree.x + between(4, 34),
          y: tree.y + between(8, 30),
          color: ["#8cc751", "#5fa344", "#41833b"][i % 3],
          vx: between(-0.6, 0.6),
          vy: between(0.4, 1.2),
          life: 24,
        });
      add({
        x: tree.x + between(8, 28),
        y: tree.y + 26,
        color: "#e2483d",
        size: 3,
        gravity: 0.5,
        floor: tree.y + 47,
        life: 34,
      });
    },
  };

  function update() {
    tick++;
    planted.forEach((crop) => {
      if (crop && stageOf(crop) < RIPE)
        crop.age += crop.wet
          ? TICKS_PER_STAGE.dry / TICKS_PER_STAGE.watered
          : 1;
    });
    bits = bits.filter((bit) => {
      bit.vy += bit.gravity;
      bit.x += bit.vx;
      bit.y = bit.floor ? Math.min(bit.floor, bit.y + bit.vy) : bit.y + bit.vy;
      return --bit.life > 0;
    });
    trees.forEach((tree) => {
      if (tree.shake) tree.shake--;
    });
    hens.forEach((bird) => {
      if (bird.hop) bird.hop--;
    });
    if (house.puff) house.puff--;
    if (still) return;

    if (tick % (house.puff ? 3 : 14) === 0)
      add({
        x: house.x + 39,
        y: house.y,
        color: "#f4eee6",
        size: 3,
        vx: 0.25,
        vy: -0.7,
        life: 18,
      });
    clouds.forEach((cloud) => {
      cloud.at = (cloud.at + cloud.speed / width) % 1;
    });
    hens.forEach((bird) => {
      if (bird.rest-- > 0) return;
      bird.x += bird.dir * 0.8;
      if (bird.x < 4) bird.dir = 1;
      else if (bird.x > width - 16) bird.dir = -1;
      else if (random() < 0.02) {
        bird.rest = between(15, 50);
        bird.dir = random() < 0.5 ? 1 : -1;
      }
    });
    butterflies.forEach((fly) => {
      if (Math.hypot(fly.tx - fly.x, fly.ty - fly.y) < 4) {
        fly.tx = between(0, width);
        fly.ty = between(ground - 60, height - 20);
      }
      const scared =
        pointer && Math.hypot(pointer.x - fly.x, pointer.y - fly.y) < 18;
      const angle = scared
        ? Math.atan2(fly.y - pointer.y, fly.x - pointer.x)
        : Math.atan2(fly.ty - fly.y, fly.tx - fly.x);
      const speed = scared ? 3 : 0.9;
      fly.x += Math.cos(angle) * speed;
      fly.y += Math.sin(angle) * speed + Math.sin(tick * 0.8) * 0.6;
    });
  }

  function draw() {
    const box = (color, x, y, w, h) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), w, h);
    };
    const put = (image, x, y) =>
      ctx.drawImage(image, Math.round(x), Math.round(y));
    const disc = (color, r) => {
      for (let dy = -r; dy <= r; dy++) {
        const half = Math.floor(Math.sqrt(r * r - dy * dy));
        box(color, sun.x - half, sun.y + dy, half * 2 + 1, 1);
      }
    };
    put(backdrop, 0, 0);
    if (!night) {
      disc("#f5b83d", sun.r);
      disc("#ffdf6b", sun.r - 2);
    }
    clouds.forEach((cloud) =>
      put(cloud.image, cloud.at * (width + 60) - 50, cloud.y),
    );
    trees.forEach((tree) =>
      put(
        tree.image,
        tree.x + (tree.shake ? (tree.shake % 2) * 2 - 1 : 0),
        tree.y,
      ),
    );
    put(sprites.house, house.x, house.y);
    tiles.forEach((tile) => {
      const crop = planted.get(tile.key);
      box("#5b3822", tile.x, tile.y, TILE.width, TILE.height);
      box(
        crop && crop.wet ? "#6b4330" : "#96643f",
        tile.x + 1,
        tile.y + 1,
        TILE.width - 2,
        TILE.height - 2,
      );
      [3, 6].forEach((y) =>
        box(
          crop && crop.wet ? "#5b3626" : "#7f5233",
          tile.x + 2,
          tile.y + y,
          TILE.width - 4,
          1,
        ),
      );
    });
    tiles.forEach((tile) => {
      const crop = planted.get(tile.key);
      if (crop)
        drawCrop(
          ctx,
          crop.kind,
          stageOf(crop),
          tile.x + TILE.width / 2,
          tile.y + 8,
        );
    });
    hens.forEach((bird) => {
      const walking = !still && bird.rest <= 0;
      put(
        sprites.hen[bird.dir][walking && tick % 4 < 2 ? 1 : 0],
        bird.x,
        height - 12 - [0, 2, 4, 5, 4, 2, 1][bird.hop],
      );
    });
    if (night) {
      box("rgba(16, 20, 66, 0.62)", 0, 0, width, height);
      stars.forEach(([x, y, phase]) => {
        if ((tick + phase) % 40 > 4)
          box("#fff8dc", x * width, y * ground, 1, 1);
      });
      disc("#f4eee6", sun.r - 1);
      box("#d5cbbd", sun.x - 3, sun.y - 2, 3, 3);
      box("#d5cbbd", sun.x + 2, sun.y + 2, 2, 2);
      box("#ffd86b", house.x + 29, house.y + 36, 5, 4);
      box("#ffd86b", house.x + 35, house.y + 36, 5, 4);
      box("#ffd86b", house.x + 29, house.y + 41, 5, 4);
      box("#ffd86b", house.x + 35, house.y + 41, 5, 4);
      fireflies.forEach(([x, y, phase]) => {
        const time = still ? phase : tick + phase;
        if (time % 30 < 18)
          box(
            "#e8ff8a",
            x * width + Math.sin(time * 0.07) * 8,
            ground - 20 + y * (height - ground) + Math.cos(time * 0.09) * 5,
            2,
            2,
          );
      });
    } else {
      butterflies.forEach((fly, i) =>
        put(fly.frames[(tick + i) % 4 < 2 ? 0 : 1], fly.x, fly.y),
      );
    }
    bits.forEach((bit) =>
      bit.image
        ? put(bit.image, bit.x, bit.y)
        : box(bit.color, bit.x, bit.y, bit.size || 2, bit.size || 2),
    );
  }

  const toScene = (event) => ({
    x: event.clientX / scale,
    y: event.clientY / scale,
  });
  const onClick = (event) => {
    const { x, y } = toScene(event);
    const target = hit(x, y);
    if (!target) return;
    actions[target.type](target);
    if (target.type !== "tile") onSound(target.type);
  };
  const onMove = (event) => {
    pointer = toScene(event);
    canvas.style.cursor = hit(pointer.x, pointer.y) ? "pointer" : "";
  };
  const onLeave = () => {
    pointer = null;
  };

  let frame;
  let last = 0;
  const loop = (now) => {
    frame = requestAnimationFrame(loop);
    if (now - last < FRAME) return;
    last = now;
    update();
    draw();
  };

  layout();
  draw();
  frame = requestAnimationFrame(loop);
  window.addEventListener("resize", layout);
  canvas.addEventListener("click", onClick);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerleave", onLeave);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", layout);
    canvas.removeEventListener("click", onClick);
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerleave", onLeave);
  };
}
