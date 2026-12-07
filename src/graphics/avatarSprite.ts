import { AvatarConfig } from '../types/game';

function parseHex(hex: string): [number, number, number] {
  const clean = (hex || '#ffffff').replace('#', '').trim();
  if (clean.length === 3) {
    return [
      parseInt(clean[0] + clean[0], 16) || 0,
      parseInt(clean[1] + clean[1], 16) || 0,
      parseInt(clean[2] + clean[2], 16) || 0,
    ];
  }
  const num = parseInt(clean.slice(0, 6), 16);
  if (Number.isNaN(num)) return [200, 200, 200];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function toHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return `#${clamp(r).toString(16).padStart(2, '0')}${clamp(g).toString(16).padStart(2, '0')}${clamp(b).toString(16).padStart(2, '0')}`;
}

function shadeHex(hex: string, factor: number): string {
  const [r, g, b] = parseHex(hex);
  if (factor >= 0) {
    return toHex(r + (255 - r) * factor, g + (255 - g) * factor, b + (255 - b) * factor);
  }
  const k = 1 + factor;
  return toHex(r * k, g * k, b * k);
}

function mixHex(hexA: string, hexB: string, t: number): string {
  const [r1, g1, b1] = parseHex(hexA);
  const [r2, g2, b2] = parseHex(hexB);
  return toHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
}

/**
 * Draw on a 32x32 SNES-grade sub-pixel grid inside the standard (16 * scale) character box.
 */
function spx(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  sub: number
) {
  ctx.fillStyle = color;
  ctx.fillRect(
    Math.floor(ox + x * sub),
    Math.floor(oy + y * sub),
    Math.max(1, Math.ceil(w * sub)),
    Math.max(1, Math.ceil(h * sub))
  );
}

export function drawPixelAvatar(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  avatar: AvatarConfig,
  scale = 3,
  animTick = 0,
  moving = false,
  jumpProgress = 0,
  nightFactor = 0,
  shadowDx = 0,
  shadowDy = 0,
  shadowAlpha = 0.24
) {
  const sub = scale / 2; // 32x32 logical sprite inside 16*scale footprint

  const skin = avatar?.skinTone || '#f5d0b5';
  const skinHi = shadeHex(skin, 0.16);
  const skinSh = shadeHex(skin, -0.18);
  const skinCheek = mixHex(skin, '#f43f5e', 0.24);

  const outfit = avatar?.outfitColor || '#dc2626';
  const outfitHi = shadeHex(outfit, 0.2);
  const outfitSh = shadeHex(outfit, -0.24);

  const overalls = avatar?.overallsColor || '#1d4ed8';
  const overallsHi = shadeHex(overalls, 0.18);
  const overallsSh = shadeHex(overalls, -0.25);

  const hair = avatar?.hairColor || '#573720';
  const hairHi = shadeHex(hair, 0.22);
  const hairSh = shadeHex(hair, -0.26);

  const eyeCol = avatar?.eyeColor || '#1e293b';
  const outline = '#2a1b12';

  const isJumping = jumpProgress > 0 && jumpProgress < 1;
  const arc = isJumping ? Math.sin(jumpProgress * Math.PI) : 0;
  const jumpOffsetPx = isJumping ? -arc * 8.5 * scale : 0;
  const bob = isJumping ? 0 : moving ? (Math.sin(animTick * 0.35) > 0 ? -1.5 : 0) : Math.sin(animTick * 0.08) > 0.85 ? -0.5 : 0;
  const stepOffset = isJumping ? 0 : moving ? Math.sin(animTick * 0.42) * 2.2 : 0;
  const armSwing = isJumping ? 0 : moving ? Math.sin(animTick * 0.42) * 1.8 : 0;

  // Ground shadow
  const shadowScale = isJumping ? Math.max(0.45, 1 - arc * 0.5) : 1;
  const sw = Math.round(20 * sub * shadowScale);
  const sx = Math.floor(ox + (32 * sub - sw) / 2 + shadowDx * scale);
  const sy = Math.floor(oy + 29 * sub + shadowDy * scale);
  ctx.fillStyle = `rgba(0,0,0,${(shadowAlpha * shadowScale).toFixed(2)})`;
  ctx.beginPath();
  ctx.ellipse(sx + sw * 0.5, sy + 1.5 * sub, sw * 0.52, Math.max(2, 2.2 * sub * shadowScale), 0, 0, Math.PI * 2);
  ctx.fill();

  const bodyOy = oy + jumpOffsetPx + bob * sub;
  const leftLegY = isJumping ? 23 : 25 + Math.max(0, stepOffset);
  const rightLegY = isJumping ? 23 : 25 + Math.max(0, -stepOffset);
  const legBaseOy = isJumping ? oy + jumpOffsetPx : oy;

  // === 1. DARK 16-BIT SILHOUETTE OUTLINE PASS ===
  // Boots & legs outline
  spx(ctx, ox, legBaseOy, isJumping ? 8 : 9, leftLegY - 1, 6, 7, outline, sub);
  spx(ctx, ox, legBaseOy, isJumping ? 18 : 17, rightLegY - 1, 6, 7, outline, sub);
  // Torso outline
  spx(ctx, ox, bodyOy, 7, 15, 18, 12, outline, sub);
  // Arms outline
  if (isJumping) {
    spx(ctx, ox, bodyOy, 3, 9, 5, 9, outline, sub);
    spx(ctx, ox, bodyOy, 24, 9, 5, 9, outline, sub);
  } else {
    spx(ctx, ox, bodyOy, 4, 15 - armSwing, 4, 8, outline, sub);
    spx(ctx, ox, bodyOy, 24, 15 + armSwing, 4, 8, outline, sub);
  }
  // Head & ears outline
  spx(ctx, ox, bodyOy, 7, 5, 18, 12, outline, sub);
  spx(ctx, ox, bodyOy, 9, 4, 14, 13, outline, sub);
  // Hair back outline for long/braids/curly
  if (avatar?.hairStyle === 'long' || avatar?.hairStyle === 'braids') {
    spx(ctx, ox, bodyOy, 6, 7, 4, 12, outline, sub);
    spx(ctx, ox, bodyOy, 22, 7, 4, 12, outline, sub);
  } else if (avatar?.hairStyle === 'curly') {
    spx(ctx, ox, bodyOy, 6, 3, 20, 8, outline, sub);
    spx(ctx, ox, bodyOy, 5, 6, 3, 7, outline, sub);
    spx(ctx, ox, bodyOy, 24, 6, 3, 7, outline, sub);
  } else if (avatar?.hairStyle === 'bob') {
    spx(ctx, ox, bodyOy, 6, 6, 4, 9, outline, sub);
    spx(ctx, ox, bodyOy, 22, 6, 4, 9, outline, sub);
  }

  // Hat outer outline
  if (avatar?.hat === 'straw') {
    spx(ctx, ox, bodyOy, 3, 3, 26, 4, outline, sub);
    spx(ctx, ox, bodyOy, 7, -1, 18, 5, outline, sub);
  } else if (avatar?.hat === 'cap') {
    spx(ctx, ox, bodyOy, 7, 1, 18, 5, outline, sub);
    spx(ctx, ox, bodyOy, 8, 4, 19, 3, outline, sub);
  } else if (avatar?.hat === 'beret') {
    spx(ctx, ox, bodyOy, 6, 1, 20, 5, outline, sub);
  } else if (avatar?.hat === 'flower') {
    spx(ctx, ox, bodyOy, 7, 2, 18, 5, outline, sub);
  } else if (avatar?.hat === 'beanie') {
    spx(ctx, ox, bodyOy, 8, -2, 16, 8, outline, sub);
  }

  // === 2. BOOTS & PANTS LEGS ===
  const lx = isJumping ? 9 : 10;
  const rx = isJumping ? 19 : 18;
  // Trouser cuff
  spx(ctx, ox, legBaseOy, lx, leftLegY, 4, 2, overallsSh, sub);
  spx(ctx, ox, legBaseOy, rx, rightLegY, 4, 2, overallsSh, sub);
  // Leather boots with toe highlight
  spx(ctx, ox, legBaseOy, lx, leftLegY + 2, 4, 3, '#5c3a21', sub);
  spx(ctx, ox, legBaseOy, lx + 1, leftLegY + 2, 2, 1, '#855836', sub);
  spx(ctx, ox, legBaseOy, lx, leftLegY + 4, 4, 1, '#362112', sub);
  spx(ctx, ox, legBaseOy, rx, rightLegY + 2, 4, 3, '#5c3a21', sub);
  spx(ctx, ox, legBaseOy, rx + 1, rightLegY + 2, 2, 1, '#855836', sub);
  spx(ctx, ox, legBaseOy, rx, rightLegY + 4, 4, 1, '#362112', sub);

  // === 3. SHIRT & DETAILED FARMER OVERALLS ===
  // Shirt base + shoulder highlights
  spx(ctx, ox, bodyOy, 8, 16, 16, 9, outfit, sub);
  spx(ctx, ox, bodyOy, 8, 16, 16, 2, outfitHi, sub);
  spx(ctx, ox, bodyOy, 8, 22, 16, 3, outfitSh, sub);
  // White/cream neck collar V
  spx(ctx, ox, bodyOy, 14, 16, 4, 2, '#faf6ee', sub);

  // Overalls bib, straps & brass buttons
  spx(ctx, ox, bodyOy, 10, 18, 12, 8, overalls, sub);
  spx(ctx, ox, bodyOy, 11, 19, 10, 2, overallsHi, sub);
  spx(ctx, ox, bodyOy, 10, 24, 12, 2, overallsSh, sub);
  // Left & right shoulder straps
  spx(ctx, ox, bodyOy, 10, 16, 2, 3, overalls, sub);
  spx(ctx, ox, bodyOy, 20, 16, 2, 3, overalls, sub);
  // Brass overall buttons + front pocket detail
  spx(ctx, ox, bodyOy, 10, 18, 2, 1, '#facc15', sub);
  spx(ctx, ox, bodyOy, 20, 18, 2, 1, '#facc15', sub);
  spx(ctx, ox, bodyOy, 13, 21, 6, 3, overallsSh, sub);
  spx(ctx, ox, bodyOy, 14, 21, 4, 2, overalls, sub);

  // === 4. ARMS (SLEEVES + HANDS) ===
  if (isJumping) {
    spx(ctx, ox, bodyOy, 4, 13, 3, 4, outfit, sub);
    spx(ctx, ox, bodyOy, 4, 10, 3, 3, skin, sub);
    spx(ctx, ox, bodyOy, 25, 13, 3, 4, outfit, sub);
    spx(ctx, ox, bodyOy, 25, 10, 3, 3, skin, sub);
  } else {
    spx(ctx, ox, bodyOy, 5, 16 - armSwing, 2, 3, outfitSh, sub);
    spx(ctx, ox, bodyOy, 5, 19 - armSwing, 2, 3, skin, sub);
    spx(ctx, ox, bodyOy, 5, 21 - armSwing, 2, 1, skinSh, sub);
    spx(ctx, ox, bodyOy, 25, 16 + armSwing, 2, 3, outfit, sub);
    spx(ctx, ox, bodyOy, 25, 19 + armSwing, 2, 3, skin, sub);
    spx(ctx, ox, bodyOy, 25, 21 + armSwing, 2, 1, skinSh, sub);
  }

  // === 5. HEAD, EARS, ROSY CHEEKS & EYES ===
  // Ears
  spx(ctx, ox, bodyOy, 8, 10, 2, 3, skinSh, sub);
  spx(ctx, ox, bodyOy, 22, 10, 2, 3, skinSh, sub);
  // Face
  spx(ctx, ox, bodyOy, 10, 6, 12, 10, skin, sub);
  spx(ctx, ox, bodyOy, 9, 8, 14, 7, skin, sub);
  // Forehead highlight & chin shadow
  spx(ctx, ox, bodyOy, 11, 6, 10, 2, skinHi, sub);
  spx(ctx, ox, bodyOy, 10, 15, 12, 1, skinSh, sub);
  // Warm rosy cheeks
  spx(ctx, ox, bodyOy, 10, 12, 2, 1, skinCheek, sub);
  spx(ctx, ox, bodyOy, 20, 12, 2, 1, skinCheek, sub);
  // Expressive Stardew-style eyes with tiny highlight dot
  spx(ctx, ox, bodyOy, 12, 10, 2, 3, eyeCol, sub);
  spx(ctx, ox, bodyOy, 18, 10, 2, 3, eyeCol, sub);
  spx(ctx, ox, bodyOy, 12, 10, 1, 1, '#ffffff', sub);
  spx(ctx, ox, bodyOy, 18, 10, 1, 1, '#ffffff', sub);
  // Subtle smile
  spx(ctx, ox, bodyOy, 14, 14, 4, 1, skinSh, sub);

  // === 6. DETAILED HAIR STYLES ===
  if (avatar?.hairStyle !== 'bald') {
    spx(ctx, ox, bodyOy, 9, 5, 14, 4, hair, sub);
    spx(ctx, ox, bodyOy, 11, 4, 10, 2, hair, sub);
    spx(ctx, ox, bodyOy, 12, 5, 8, 1, hairHi, sub);
    spx(ctx, ox, bodyOy, 9, 8, 2, 2, hairSh, sub);
    spx(ctx, ox, bodyOy, 21, 8, 2, 2, hairSh, sub);
    if (avatar?.hairStyle === 'long') {
      spx(ctx, ox, bodyOy, 7, 8, 2, 10, hair, sub);
      spx(ctx, ox, bodyOy, 23, 8, 2, 10, hair, sub);
      spx(ctx, ox, bodyOy, 7, 15, 2, 3, hairSh, sub);
      spx(ctx, ox, bodyOy, 23, 15, 2, 3, hairSh, sub);
    } else if (avatar?.hairStyle === 'braids') {
      spx(ctx, ox, bodyOy, 7, 8, 2, 9, hair, sub);
      spx(ctx, ox, bodyOy, 23, 8, 2, 9, hair, sub);
      spx(ctx, ox, bodyOy, 7, 16, 2, 1, '#ef4444', sub); // braid ribbons
      spx(ctx, ox, bodyOy, 23, 16, 2, 1, '#ef4444', sub);
      spx(ctx, ox, bodyOy, 7, 17, 2, 2, hairSh, sub);
      spx(ctx, ox, bodyOy, 23, 17, 2, 2, hairSh, sub);
    } else if (avatar?.hairStyle === 'bob') {
      spx(ctx, ox, bodyOy, 7, 7, 2, 7, hair, sub);
      spx(ctx, ox, bodyOy, 23, 7, 2, 7, hair, sub);
      spx(ctx, ox, bodyOy, 8, 13, 2, 1, hairSh, sub);
      spx(ctx, ox, bodyOy, 22, 13, 2, 1, hairSh, sub);
    } else if (avatar?.hairStyle === 'curly') {
      spx(ctx, ox, bodyOy, 7, 4, 18, 4, hair, sub);
      spx(ctx, ox, bodyOy, 6, 7, 3, 5, hair, sub);
      spx(ctx, ox, bodyOy, 23, 7, 3, 5, hair, sub);
      spx(ctx, ox, bodyOy, 10, 4, 3, 2, hairHi, sub);
      spx(ctx, ox, bodyOy, 18, 4, 3, 2, hairHi, sub);
    }
  } else {
    // Shiny bald head highlight
    spx(ctx, ox, bodyOy, 12, 6, 4, 1, '#ffffff', sub);
  }

  // === 7. GLASSES & BEARD ===
  if (avatar?.glasses) {
    spx(ctx, ox, bodyOy, 10, 10, 5, 3, 'rgba(30, 41, 59, 0.35)', sub);
    spx(ctx, ox, bodyOy, 17, 10, 5, 3, 'rgba(30, 41, 59, 0.35)', sub);
    spx(ctx, ox, bodyOy, 10, 9, 5, 1, '#334155', sub);
    spx(ctx, ox, bodyOy, 15, 10, 2, 1, '#334155', sub);
    spx(ctx, ox, bodyOy, 17, 9, 5, 1, '#334155', sub);
  }

  if (avatar?.beard) {
    spx(ctx, ox, bodyOy, 11, 13, 10, 2, hair, sub);
    spx(ctx, ox, bodyOy, 12, 15, 8, 2, hairSh, sub);
    spx(ctx, ox, bodyOy, 14, 13, 4, 1, hairHi, sub);
  }

  // === 8. DETAILED 16-BIT HATS ===
  if (avatar?.hat === 'straw') {
    spx(ctx, ox, bodyOy, 4, 4, 24, 2, '#eab308', sub);
    spx(ctx, ox, bodyOy, 6, 5, 20, 1, '#ca8a04', sub);
    spx(ctx, ox, bodyOy, 8, 0, 16, 4, '#facc15', sub);
    spx(ctx, ox, bodyOy, 10, 0, 12, 2, '#fef08a', sub);
    spx(ctx, ox, bodyOy, 8, 3, 16, 1, '#dc2626', sub); // hatband ribbon
  } else if (avatar?.hat === 'cap') {
    spx(ctx, ox, bodyOy, 8, 2, 16, 4, '#2563eb', sub);
    spx(ctx, ox, bodyOy, 10, 2, 10, 2, '#60a5fa', sub);
    spx(ctx, ox, bodyOy, 9, 5, 17, 1, '#1d4ed8', sub); // visor
  } else if (avatar?.hat === 'beret') {
    spx(ctx, ox, bodyOy, 7, 2, 18, 3, '#0f766e', sub);
    spx(ctx, ox, bodyOy, 9, 2, 12, 1, '#2dd4bf', sub);
    spx(ctx, ox, bodyOy, 15, 1, 3, 1, '#115e59', sub);
  } else if (avatar?.hat === 'flower') {
    spx(ctx, ox, bodyOy, 8, 4, 16, 2, '#16a34a', sub);
    spx(ctx, ox, bodyOy, 9, 3, 3, 3, '#f43f5e', sub);
    spx(ctx, ox, bodyOy, 10, 4, 1, 1, '#fef08a', sub);
    spx(ctx, ox, bodyOy, 15, 2, 3, 3, '#facc15', sub);
    spx(ctx, ox, bodyOy, 20, 3, 3, 3, '#ec4899', sub);
    spx(ctx, ox, bodyOy, 21, 4, 1, 1, '#ffffff', sub);
  } else if (avatar?.hat === 'beanie') {
    spx(ctx, ox, bodyOy, 9, 0, 14, 5, '#b91c1c', sub);
    spx(ctx, ox, bodyOy, 9, 4, 14, 2, '#dc2626', sub);
    spx(ctx, ox, bodyOy, 11, 1, 8, 2, '#ef4444', sub);
    spx(ctx, ox, bodyOy, 14, -1, 4, 2, '#fef2f2', sub); // pom-pom
  }

  // === 9. NIGHT LANTERN ===
  if (nightFactor > 0.25) {
    const swing = moving ? Math.round(Math.sin(animTick * 0.35)) : 0;
    const lx = 26 + swing * 0.8;
    const ly = isJumping ? 12 : 18;
    spx(ctx, ox, bodyOy, lx, ly - 2, 4, 2, '#334155', sub);
    spx(ctx, ox, bodyOy, lx - 1, ly, 6, 6, '#1e293b', sub);
    spx(ctx, ox, bodyOy, lx, ly + 1, 4, 4, '#fef08a', sub);
    spx(ctx, ox, bodyOy, lx + 1, ly + 2, 2, 2, '#ffffff', sub);
  }
}
