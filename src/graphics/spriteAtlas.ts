import { Season } from '../types/game';

export type SpriteKey =
  | 'farmhouse'
  | 'hofladen'
  | 'waldmine'
  | 'barn'
  | 'tree_oak_summer'
  | 'tree_pine_summer'
  | 'tree_oak_autumn'
  | 'tree_pine_winter'
  | 'tree_apple'
  | 'bush_berry'
  | 'boulder_mossy'
  | 'hay_barrel'
  | 'animal_cow'
  | 'animal_sheep'
  | 'animal_chicken'
  | 'animal_pig'
  | 'animal_duck'
  | 'char_farmer'
  | 'char_worker'
  | 'char_visitor'
  | 'crop_wheat'
  | 'crop_strawberry'
  | 'crop_pumpkin'
  | 'crop_cabbage'
  | 'crop_sunflower'
  | 'crop_tomato'
  | 'crop_corn'
  | 'wildflowers_mushroom'
  | 'village_museum'
  | 'village_station'
  | 'train_locomotive'
  | 'village_cottage'
  | 'tile_grass'
  | 'tile_dirt'
  | 'tile_cobble'
  | 'tile_water'
  | 'house_blue_gable'
  | 'house_stone_manor'
  | 'house_thatched'
  | 'house_bakery_shop'
  | 'house_wood_cabin'
  | 'house_garden_villa'
  | 'house_atelier'
  | 'house_twin_roof'
  | 'biz_bakery'
  | 'biz_supermarket'
  | 'biz_dairy'
  | 'biz_auto'
  | 'biz_trade'
  | 'fire_truck'
  | 'park_gate'
  | 'park_ferris'
  | 'park_carousel'
  | 'park_sky_tower'
  | 'park_coaster'
  | 'park_water_flume'
  | 'park_ghost_castle'
  | 'park_snack_booth'
  | 'npc_villager_1'
  | 'npc_villager_2'
  | 'npc_villager_3'
  | 'npc_villager_4'
  | 'npc_postman'
  | 'npc_merchant'
  | 'npc_firefighter'
  | 'pet_cat'
  | 'veh_bicycle'
  | 'veh_cart'
  | 'prop_fountain'
  | 'prop_noticeboard'
  | 'prop_lantern_post'
  | 'prop_well'
  | 'pet_dog'
  | 'prop_shelter'
  | 'crop_stage_1'
  | 'crop_stage_2'
  | 'crop_stage_3'
  | 'crop_radish'
  | 'crop_carrot'
  | 'crop_potato'
  | 'crop_asparagus'
  | 'crop_cucumber'
  | 'crop_bell_pepper'
  | 'crop_chili_pepper'
  | 'crop_hops'
  | 'crop_lotus'
  | 'crop_orchid'
  | 'crop_saffron'
  | 'crop_truffle_melon'
  | 'crop_withered'
  | 'mushroom_stage_1'
  | 'mushroom_stage_2'
  | 'shroom_champignon'
  | 'shroom_chanterelle'
  | 'shroom_porcini'
  | 'shroom_glowmorel'
  | 'shroom_truffle'
  | 'shroom_royal_amber'
  | 'train_wagon_wood'
  | 'train_wagon_blue'
  | 'train_wagon_green'
  | 'train_wagon_loaded'
  | 'pet_pig'
  | 'pet_alien'
  | 'merch_wagon'
  | 'station_crates'
  | 'deco_scarecrow'
  | 'deco_windmill'
  | 'deco_greenhouse'
  | 'deco_sprinkler'
  | 'machine_preserve_jar'
  | 'machine_bakery_oven'
  | 'machine_cheese_press'
  | 'machine_fish_smoker'
  | 'machine_brewery'
  | 'machine_feast_kitchen'
  | 'deco_mailbox'
  | 'deco_beehive'
  | 'animal_goat'
  | 'deco_obelisk'
  | 'deco_golden_statue'
  | 'deco_campfire'
  | 'deco_xmas_tree'
  | 'deco_xmas_snowman'
  | 'deco_xmas_nutcracker'
  | 'deco_pond'
  | 'deco_bench'
  | 'deco_wheelbarrow'
  | 'deco_water_trough'
  | 'deco_flowerbed'
  | 'deco_wooden_bridge'
  | 'env_reeds'
  | 'env_meadow_flowers'
  | 'env_meadow_clover'
  | 'deco_fence_post'
  | 'deco_fence_gate'
  | 'deco_trophy_fair'
  | 'deco_xmas_arch'
  | 'evt_ufo'
  | 'evt_santa_sleigh'
  | 'evt_gift_box'
  | 'deco_cherry_tree'
  | 'deco_hay_bale'
  | 'deco_oak_barrel'
  | 'deco_garden_lantern'
  | 'deco_beer_table';

const ALL_SPRITE_KEYS: SpriteKey[] = [
  'farmhouse',
  'hofladen',
  'waldmine',
  'barn',
  'tree_oak_summer',
  'tree_pine_summer',
  'tree_oak_autumn',
  'tree_pine_winter',
  'tree_apple',
  'bush_berry',
  'boulder_mossy',
  'hay_barrel',
  'animal_cow',
  'animal_sheep',
  'animal_chicken',
  'animal_pig',
  'animal_duck',
  'char_farmer',
  'char_worker',
  'char_visitor',
  'crop_wheat',
  'crop_strawberry',
  'crop_pumpkin',
  'crop_cabbage',
  'crop_sunflower',
  'crop_tomato',
  'crop_corn',
  'wildflowers_mushroom',
  'village_museum',
  'village_station',
  'train_locomotive',
  'village_cottage',
  'tile_grass',
  'tile_dirt',
  'tile_cobble',
  'tile_water',
  'house_blue_gable',
  'house_stone_manor',
  'house_thatched',
  'house_bakery_shop',
  'house_wood_cabin',
  'house_garden_villa',
  'house_atelier',
  'house_twin_roof',
  'biz_bakery',
  'biz_supermarket',
  'biz_dairy',
  'biz_auto',
  'biz_trade',
  'fire_truck',
  'park_gate',
  'park_ferris',
  'park_carousel',
  'park_sky_tower',
  'park_coaster',
  'park_water_flume',
  'park_ghost_castle',
  'park_snack_booth',
  'npc_villager_1',
  'npc_villager_2',
  'npc_villager_3',
  'npc_villager_4',
  'npc_postman',
  'npc_merchant',
  'npc_firefighter',
  'pet_cat',
  'veh_bicycle',
  'veh_cart',
  'prop_fountain',
  'prop_noticeboard',
  'prop_lantern_post',
  'prop_well',
  'pet_dog',
  'prop_shelter',
  'crop_stage_1',
  'crop_stage_2',
  'crop_stage_3',
  'crop_radish',
  'crop_carrot',
  'crop_potato',
  'crop_asparagus',
  'crop_cucumber',
  'crop_bell_pepper',
  'crop_chili_pepper',
  'crop_hops',
  'crop_lotus',
  'crop_orchid',
  'crop_saffron',
  'crop_truffle_melon',
  'crop_withered',
  'mushroom_stage_1',
  'mushroom_stage_2',
  'shroom_champignon',
  'shroom_chanterelle',
  'shroom_porcini',
  'shroom_glowmorel',
  'shroom_truffle',
  'shroom_royal_amber',
  'train_wagon_wood',
  'train_wagon_blue',
  'train_wagon_green',
  'train_wagon_loaded',
  'pet_pig',
  'pet_alien',
  'merch_wagon',
  'station_crates',
  'deco_scarecrow',
  'deco_windmill',
  'deco_greenhouse',
  'deco_sprinkler',
  'machine_preserve_jar',
  'machine_bakery_oven',
  'machine_cheese_press',
  'machine_fish_smoker',
  'machine_brewery',
  'machine_feast_kitchen',
  'deco_mailbox',
  'deco_beehive',
  'animal_goat',
  'deco_obelisk',
  'deco_golden_statue',
  'deco_campfire',
  'deco_xmas_tree',
  'deco_xmas_snowman',
  'deco_xmas_nutcracker',
  'deco_pond',
  'deco_bench',
  'deco_wheelbarrow',
  'deco_water_trough',
  'deco_flowerbed',
  'deco_wooden_bridge',
  'env_reeds',
  'env_meadow_flowers',
  'env_meadow_clover',
  'deco_fence_post',
  'deco_fence_gate',
  'deco_trophy_fair',
  'deco_xmas_arch',
  'evt_ufo',
  'evt_santa_sleigh',
  'evt_gift_box',
  'deco_cherry_tree',
  'deco_hay_bale',
  'deco_oak_barrel',
  'deco_garden_lantern',
  'deco_beer_table',
];

const imageCache = new Map<SpriteKey, HTMLImageElement>();
const seasonalTileCache = new Map<string, HTMLCanvasElement>();
let preloadStarted = false;

function getSpriteUrl(key: SpriteKey): string {
  const base = (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env?.BASE_URL ?? './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}assets/sprites/${key}.png`;
}

export function preloadVarianteBSprites(): void {
  if (preloadStarted || typeof Image === 'undefined') return;
  preloadStarted = true;
  for (const key of ALL_SPRITE_KEYS) {
    const img = new Image();
    img.decoding = 'async';
    img.src = getSpriteUrl(key);
    imageCache.set(key, img);
  }
}

export function getSprite(key: SpriteKey): HTMLImageElement | null {
  if (!preloadStarted) {
    preloadVarianteBSprites();
  }
  const img = imageCache.get(key);
  if (!img || !img.complete || img.naturalWidth === 0) {
    return null;
  }
  return img;
}

export function getSeasonalTileCanvas(
  kind: 'grass' | 'dirt' | 'cobble' | 'water',
  season: Season
): HTMLCanvasElement | null {
  const cacheKey = `${kind}:${season}`;
  const cached = seasonalTileCache.get(cacheKey);
  if (cached) return cached;

  const tileKey: SpriteKey =
    kind === 'grass'
      ? 'tile_grass'
      : kind === 'dirt'
      ? 'tile_dirt'
      : kind === 'cobble'
      ? 'tile_cobble'
      : 'tile_water';

  const img = getSprite(tileKey);
  if (!img || typeof document === 'undefined') return null;

  const c = document.createElement('canvas');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const tctx = c.getContext('2d');
  if (!tctx) return null;
  tctx.imageSmoothingEnabled = false;
  tctx.drawImage(img, 0, 0);

  // Subtle seasonal grading while preserving crisp pixel texture
  if (kind === 'grass') {
    if (season === 'spring') {
      tctx.fillStyle = 'rgba(132, 204, 22, 0.14)';
      tctx.fillRect(0, 0, c.width, c.height);
    } else if (season === 'autumn') {
      tctx.fillStyle = 'rgba(180, 110, 24, 0.42)';
      tctx.fillRect(0, 0, c.width, c.height);
    } else if (season === 'winter') {
      tctx.fillStyle = 'rgba(226, 238, 250, 0.72)';
      tctx.fillRect(0, 0, c.width, c.height);
    }
  } else if (kind === 'cobble' && season === 'winter') {
    tctx.fillStyle = 'rgba(226, 240, 255, 0.34)';
    tctx.fillRect(0, 0, c.width, c.height);
  } else if (kind === 'water' && season === 'winter') {
    tctx.fillStyle = 'rgba(207, 232, 252, 0.32)';
    tctx.fillRect(0, 0, c.width, c.height);
  } else if (kind === 'dirt' && season === 'winter') {
    tctx.fillStyle = 'rgba(203, 213, 225, 0.25)';
    tctx.fillRect(0, 0, c.width, c.height);
  }

  seasonalTileCache.set(cacheKey, c);
  return c;
}

export function drawContainedSprite(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  boxW: number,
  boxH: number,
  alignY: 'bottom' | 'center' = 'bottom',
  flipX = false
): void {
  const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
  let drawW = boxW;
  let drawH = drawW / aspect;
  if (drawH > boxH) {
    drawH = boxH;
    drawW = drawH * aspect;
  }
  const drawX = dx + (boxW - drawW) * 0.5;
  const drawY = alignY === 'bottom' ? dy + (boxH - drawH) : dy + (boxH - drawH) * 0.5;

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  if (flipX) {
    ctx.translate(drawX + drawW, drawY);
    ctx.scale(-1, 1);
    ctx.drawImage(img, 0, 0, drawW, drawH);
  } else {
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }
  ctx.restore();
}
