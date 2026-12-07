import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('public/assets/sprites');
fs.mkdirSync(OUT_DIR, { recursive: true });

function readRgba(imgPath) {
  const dimOut = execFileSync('identify', ['-format', '%w %h', imgPath], { encoding: 'utf8' }).trim();
  const [width, height] = dimOut.split(/\s+/).map(Number);
  const buf = execFileSync('convert', [imgPath, '-depth', '8', 'rgba:-'], {
    maxBuffer: width * height * 4 + 1024,
  });
  return { width, height, data: new Uint8Array(buf) };
}

function writeRgbaPng(outPath, width, height, rgba, maxSize = 0) {
  const args = ['-size', `${width}x${height}`, '-depth', '8', 'rgba:-'];
  if (maxSize > 0 && (width > maxSize || height > maxSize)) {
    args.push('-filter', 'Box', '-resize', `${maxSize}x${maxSize}>`);
  }
  args.push('-strip', outPath);
  execFileSync('convert', args, { input: Buffer.from(rgba) });
}

function isBgMagenta(r, g, b, strict = false) {
  if (strict) {
    const mgDelta = (r + b) * 0.5 - g;
    return r >= 130 && b >= 130 && g <= 95 && Math.abs(r - b) <= 65 && mgDelta >= 55;
  }
  const mgDelta = (r + b) * 0.5 - g;
  return r >= 145 && b >= 145 && g <= 125 && mgDelta >= 40;
}

function findBestSplit(data, w, h, target, vertical, range = 45) {
  let bestPos = target;
  let bestScore = -1;
  const start = Math.max(10, target - range);
  const end = Math.min((vertical ? w : h) - 10, target + range);
  for (let pos = start; pos <= end; pos++) {
    let score = 0;
    const len = vertical ? h : w;
    for (let i = 0; i < len; i++) {
      const idx = (vertical ? i * w + pos : pos * w + i) * 4;
      if (isBgMagenta(data[idx], data[idx + 1], data[idx + 2], false)) {
        score++;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestPos = pos;
    }
  }
  return bestPos;
}

function extractCell(src, x0, y0, x1, y1, outPath, maxDim = 256) {
  const cw = x1 - x0;
  const ch = y1 - y0;
  const cell = new Uint8Array(cw * ch * 4);
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const si = ((y0 + y) * src.width + (x0 + x)) * 4;
      const di = (y * cw + x) * 4;
      cell[di] = src.data[si];
      cell[di + 1] = src.data[si + 1];
      cell[di + 2] = src.data[si + 2];
      cell[di + 3] = 255;
    }
  }

  // 1. Edge BFS floodfill + interior strict neon-magenta seed floodfill
  const visited = new Uint8Array(cw * ch);
  const queue = new Int32Array(cw * ch);
  let head = 0;
  let tail = 0;

  const pushIfBg = (idx, strict) => {
    if (visited[idx]) return;
    const p = idx * 4;
    if (isBgMagenta(cell[p], cell[p + 1], cell[p + 2], strict)) {
      visited[idx] = 1;
      cell[p + 3] = 0;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < cw; x++) {
    pushIfBg(x, false);
    pushIfBg((ch - 1) * cw + x, false);
  }
  for (let y = 0; y < ch; y++) {
    pushIfBg(y * cw, false);
    pushIfBg(y * cw + (cw - 1), false);
  }
  // Strict interior pockets (e.g., between legs, trellis, railway sleepers)
  for (let i = 0; i < cw * ch; i++) {
    if (!visited[i]) {
      const p = i * 4;
      if (isBgMagenta(cell[p], cell[p + 1], cell[p + 2], true)) {
        visited[i] = 1;
        cell[p + 3] = 0;
        queue[tail++] = i;
      }
    }
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % cw;
    const y = (idx - x) / cw;
    if (x > 0) pushIfBg(idx - 1, false);
    if (x + 1 < cw) pushIfBg(idx + 1, false);
    if (y > 0) pushIfBg(idx - cw, false);
    if (y + 1 < ch) pushIfBg(idx + cw, false);
  }

  // 2. Defringe 3 passes around transparent edges to eliminate JPEG magenta halo
  for (let pass = 0; pass < 3; pass++) {
    const toClear = [];
    for (let y = 0; y < ch; y++) {
      for (let x = 0; x < cw; x++) {
        const idx = y * cw + x;
        const p = idx * 4;
        if (cell[p + 3] === 0) continue;
        const touchesTransparent =
          (x > 0 && cell[(idx - 1) * 4 + 3] === 0) ||
          (x + 1 < cw && cell[(idx + 1) * 4 + 3] === 0) ||
          (y > 0 && cell[(idx - cw) * 4 + 3] === 0) ||
          (y + 1 < ch && cell[(idx + cw) * 4 + 3] === 0);
        if (!touchesTransparent) continue;
        const r = cell[p];
        const g = cell[p + 1];
        const b = cell[p + 2];
        const mgExcess = (r + b) * 0.5 - g;
        if (mgExcess > 22 && r > g + 14 && b > g + 14) {
          if (g < 95 && mgExcess > 45) {
            toClear.push(idx);
          } else {
            // Despill pink fringe into dark pixel-art outline tone
            const lum = (r * 0.3 + g * 0.59 + b * 0.11) * 0.4;
            cell[p] = Math.min(r, Math.max(24, Math.round(lum)));
            cell[p + 1] = Math.min(g, Math.max(18, Math.round(lum * 0.8)));
            cell[p + 2] = Math.min(b, Math.max(14, Math.round(lum * 0.72)));
          }
        }
      }
    }
    for (const idx of toClear) {
      cell[idx * 4 + 3] = 0;
    }
  }

  // 2b. Prune tiny disconnected edge speckles (e.g. neighbor sprite corners < 2.5% of sprite area)
  const compVisited = new Uint8Array(cw * ch);
  const compQueue = new Int32Array(cw * ch);
  const components = [];
  for (let i = 0; i < cw * ch; i++) {
    if (cell[i * 4 + 3] === 0 || compVisited[i]) continue;
    let cHead = 0;
    let cTail = 0;
    compVisited[i] = 1;
    compQueue[cTail++] = i;
    const pixels = [];
    while (cHead < cTail) {
      const idx = compQueue[cHead++];
      pixels.push(idx);
      const x = idx % cw;
      const y = (idx - x) / cw;
      const neighbors = [];
      if (x > 0) neighbors.push(idx - 1);
      if (x + 1 < cw) neighbors.push(idx + 1);
      if (y > 0) neighbors.push(idx - cw);
      if (y + 1 < ch) neighbors.push(idx + cw);
      for (const n of neighbors) {
        if (!compVisited[n] && cell[n * 4 + 3] > 0) {
          compVisited[n] = 1;
          compQueue[cTail++] = n;
        }
      }
    }
    components.push(pixels);
  }
  if (components.length > 1) {
    components.sort((a, b) => b.length - a.length);
    const mainCount = components[0].length;
    for (let k = 1; k < components.length; k++) {
      // Remove isolated tiny blobs or fragments detached near the cell rim
      if (components[k].length < Math.max(40, mainCount * 0.025)) {
        for (const idx of components[k]) {
          cell[idx * 4 + 3] = 0;
        }
      }
    }
  }

  // 3. Auto-trim tight bounding box (+ 1px margin)
  let minX = cw;
  let minY = ch;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      if (cell[(y * cw + x) * 4 + 3] > 0) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX || maxY < minY) {
    throw new Error(`Empty sprite for ${outPath}`);
  }
  minX = Math.max(0, minX - 1);
  minY = Math.max(0, minY - 1);
  maxX = Math.min(cw - 1, maxX + 1);
  maxY = Math.min(ch - 1, maxY + 1);

  const tw = maxX - minX + 1;
  const th = maxY - minY + 1;
  const trimmed = new Uint8Array(tw * th * 4);
  for (let y = 0; y < th; y++) {
    for (let x = 0; x < tw; x++) {
      const si = ((minY + y) * cw + (minX + x)) * 4;
      const di = (y * tw + x) * 4;
      trimmed[di] = cell[si];
      trimmed[di + 1] = cell[si + 1];
      trimmed[di + 2] = cell[si + 2];
      trimmed[di + 3] = cell[si + 3];
    }
  }

  writeRgbaPng(outPath, tw, th, trimmed, maxDim);
  console.log(`Extracted ${path.basename(outPath)} (${tw}x${th})`);
}

function processGrid(imgPath, cols, rows, names, maxDim = 256, cellInset = 2) {
  const src = readRgba(imgPath);
  const xs = [0];
  for (let c = 1; c < cols; c++) {
    xs.push(findBestSplit(src.data, src.width, src.height, Math.round((src.width * c) / cols), true, 48));
  }
  xs.push(src.width);

  const ys = [0];
  for (let r = 1; r < rows; r++) {
    ys.push(findBestSplit(src.data, src.width, src.height, Math.round((src.height * r) / rows), false, 48));
  }
  ys.push(src.height);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const name = names[r * cols + c];
      if (!name) continue;
      const x0 = Math.min(xs[c] + cellInset, xs[c + 1] - 4);
      const y0 = Math.min(ys[r] + cellInset, ys[r + 1] - 4);
      const x1 = Math.max(x0 + 4, xs[c + 1] - cellInset);
      const y1 = Math.max(y0 + 4, ys[r + 1] - cellInset);
      extractCell(src, x0, y0, x1, y1, path.join(OUT_DIR, `${name}.png`), maxDim);
    }
  }
}

processGrid('src/assets/images/spritesheet_farm_buildings_1796660281814.jpg', 2, 2, [
  'farmhouse',
  'hofladen',
  'waldmine',
  'barn',
], 320);

processGrid('src/assets/images/spritesheet_trees_nature_1796660281388.jpg', 4, 2, [
  'tree_oak_summer',
  'tree_pine_summer',
  'tree_oak_autumn',
  'tree_pine_winter',
  'tree_apple',
  'bush_berry',
  'boulder_mossy',
  'hay_barrel',
], 160);

processGrid('src/assets/images/spritesheet_animals_chars_1796660281756.jpg', 4, 2, [
  'animal_cow',
  'animal_sheep',
  'animal_chicken',
  'animal_pig',
  'animal_duck',
  'char_farmer',
  'char_worker',
  'char_visitor',
], 128);

processGrid('src/assets/images/spritesheet_crops_garden_1796660282944.jpg', 4, 2, [
  'crop_wheat',
  'crop_strawberry',
  'crop_pumpkin',
  'crop_cabbage',
  'crop_sunflower',
  'crop_tomato',
  'crop_corn',
  'wildflowers_mushroom',
], 128);

processGrid('src/assets/images/spritesheet_village_landmarks_1796660284760.jpg', 2, 2, [
  'village_museum',
  'village_station',
  'train_locomotive',
  'village_cottage',
], 320, 12);

// Grafik-Paket 2 Sheets
processGrid('src/assets/images/spritesheet_village_houses_1_1796662032608.jpg', 2, 2, [
  'house_blue_gable',
  'house_stone_manor',
  'house_thatched',
  'house_bakery_shop',
], 280, 6);

processGrid('src/assets/images/spritesheet_village_houses_2_1796662033703.jpg', 2, 2, [
  'house_wood_cabin',
  'house_garden_villa',
  'house_atelier',
  'house_twin_roof',
], 280, 12);

processGrid('src/assets/images/spritesheet_west_businesses_1796662035058.jpg', 3, 2, [
  'biz_bakery',
  'biz_supermarket',
  'biz_dairy',
  'biz_auto',
  'biz_trade',
  'fire_truck',
], 320, 6);

processGrid('src/assets/images/spritesheet_theme_park_1796662034948.jpg', 4, 2, [
  'park_gate',
  'park_ferris',
  'park_carousel',
  'park_sky_tower',
  'park_coaster',
  'park_water_flume',
  'park_ghost_castle',
  'park_snack_booth',
], 280, 6);

processGrid('src/assets/images/spritesheet_village_npcs_1796662035894.jpg', 4, 2, [
  'npc_villager_1',
  'npc_villager_2',
  'npc_villager_3',
  'npc_villager_4',
  'npc_postman',
  'npc_merchant',
  'npc_firefighter',
  'pet_cat',
], 128, 6);

processGrid('src/assets/images/spritesheet_props_vehicles_1796662037768.jpg', 4, 2, [
  'veh_bicycle',
  'veh_cart',
  'prop_fountain',
  'prop_noticeboard',
  'prop_lantern_post',
  'prop_well',
  'pet_dog',
  'prop_shelter',
], 192, 6);

// Grafik-Paket 3: Wachstumsphasen, Wurzelgemüse, Exoten & Pilze
processGrid('src/assets/images/spritesheet_growth_and_roots_1796663563125.jpg', 4, 2, [
  'crop_stage_1',
  'crop_stage_2',
  'crop_stage_3',
  'crop_radish',
  'crop_carrot',
  'crop_potato',
  'crop_asparagus',
  'crop_cucumber',
], 128, 6);

processGrid('src/assets/images/spritesheet_peppers_exotics_1796663564817.jpg', 4, 2, [
  'crop_bell_pepper',
  'crop_chili_pepper',
  'crop_hops',
  'crop_lotus',
  'crop_orchid',
  'crop_saffron',
  'crop_truffle_melon',
  'crop_withered',
], 128, 6);

processGrid('src/assets/images/spritesheet_mushrooms_all_1796663565025.jpg', 4, 2, [
  'mushroom_stage_1',
  'mushroom_stage_2',
  'shroom_champignon',
  'shroom_chanterelle',
  'shroom_porcini',
  'shroom_glowmorel',
  'shroom_truffle',
  'shroom_royal_amber',
], 128, 6);

// Grafik-Paket 4: Horizontaler Güterzug, Waggons, Haustiere (Schwein & Alien), Händlerwagen & Frachtkisten
{
  const src = readRgba('src/assets/images/spritesheet_train_pets_16bit_1796664853438.jpg');
  const splitInY = (y0, y1, target, range = 60) => {
    let best = target;
    let bestScore = -1;
    for (let x = Math.max(10, target - range); x <= Math.min(src.width - 10, target + range); x++) {
      let score = 0;
      for (let y = y0; y < y1; y++) {
        const i = (y * src.width + x) * 4;
        if (isBgMagenta(src.data[i], src.data[i + 1], src.data[i + 2], false)) score++;
      }
      if (score > bestScore) {
        bestScore = score;
        best = x;
      }
    }
    return best;
  };

  // Row 1: flat horizontal steam locomotive (wheels aligned cleanly, excluding bottom guide line at y=223) + open harvest wagon
  extractCell(src, 0, 36, 456, 222, path.join(OUT_DIR, 'train_locomotive.png'), 320);
  extractCell(src, 1049, 36, src.width, 222, path.join(OUT_DIR, 'train_wagon_loaded.png'), 240);

  // Row 2: 3 freight wagons cleanly separated
  const r2Cols = [
    0,
    splitInY(280, 468, 344, 60),
    splitInY(280, 468, 688, 60),
    splitInY(280, 468, 1032, 60),
    src.width,
  ];
  const r2Names = [null, 'train_wagon_wood', 'train_wagon_blue', 'train_wagon_green'];
  for (let c = 0; c < r2Names.length; c++) {
    if (!r2Names[c]) continue;
    extractCell(src, r2Cols[c] + 4, 280, r2Cols[c + 1] - 4, 468, path.join(OUT_DIR, `${r2Names[c]}.png`), 240);
  }

  // Row 3: Pig pet, Alien pet, Merchant wagon, Station crates
  const r3Cols = [
    0,
    splitInY(496, 732, 344, 60),
    splitInY(496, 732, 688, 60),
    splitInY(496, 732, 1032, 60),
    src.width,
  ];
  const r3Names = ['pet_pig', 'pet_alien', 'merch_wagon', 'station_crates'];
  for (let c = 0; c < r3Names.length; c++) {
    extractCell(src, r3Cols[c] + 4, 496, r3Cols[c + 1] - 4, 732, path.join(OUT_DIR, `${r3Names[c]}.png`), 192);
  }
}

// Grafik-Paket 5: Hof-Deko, Maschinen, Tiere, Brücken, Natur, Winter & Events
processGrid('src/assets/images/spritesheet_machines_farm_16bit_1796665842301.jpg', 4, 2, [
  'deco_scarecrow',
  'deco_windmill',
  'deco_greenhouse',
  'deco_sprinkler',
  'machine_preserve_jar',
  'machine_bakery_oven',
  'machine_cheese_press',
  'machine_fish_smoker',
], 160, 6);

processGrid('src/assets/images/spritesheet_machines_craft_16bit_1796665841246.jpg', 4, 2, [
  'machine_brewery',
  'machine_feast_kitchen',
  'deco_mailbox',
  'deco_beehive',
  'animal_goat',
  'deco_obelisk',
  'deco_golden_statue',
  'deco_campfire',
], 160, 6);

processGrid('src/assets/images/spritesheet_yard_winter_16bit_1796665843300.jpg', 4, 2, [
  'deco_xmas_tree',
  'deco_xmas_snowman',
  'deco_xmas_nutcracker',
  'deco_pond',
  'deco_bench',
  'deco_wheelbarrow',
  'deco_water_trough',
  'deco_flowerbed',
], 160, 6);

processGrid('src/assets/images/spritesheet_nature_river_16bit_1796665844663.jpg', 4, 2, [
  'deco_wooden_bridge',
  'env_reeds',
  'env_meadow_flowers',
  'env_meadow_clover',
  'deco_fence_post',
  'deco_fence_gate',
  'deco_trophy_fair',
  'deco_xmas_arch',
], 160, 6);

processGrid('src/assets/images/spritesheet_events_icons_16bit_1796665844339.jpg', 4, 2, [
  'evt_ufo',
  'evt_santa_sleigh',
  'evt_gift_box',
  'deco_cherry_tree',
  'deco_hay_bale',
  'deco_oak_barrel',
  'deco_garden_lantern',
  'deco_beer_table',
], 192, 6);

// Extract seamless terrain textures (2x2 from 1024x1024)
const terrainPath = 'src/assets/images/tileset_terrain_textures_1796660285147.jpg';
const terrainCrops = [
  ['tile_grass.png', '464x464+24+24'],
  ['tile_dirt.png', '275x440+590+32'],
  ['tile_cobble.png', '464x464+24+536'],
  ['tile_water.png', '464x464+536+536'],
];
for (const [fname, cropSpec] of terrainCrops) {
  execFileSync('convert', [
    terrainPath,
    '-crop',
    cropSpec,
    '+repage',
    '-filter',
    'Box',
    '-resize',
    '128x128!',
    '-strip',
    path.join(OUT_DIR, fname),
  ]);
  console.log(`Extracted ${fname}`);
}
