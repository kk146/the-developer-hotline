import {
  CanvasTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  RepeatWrapping,
  SRGBColorSpace,
} from 'three';
import { PALETTE } from './palette';

/**
 * Procedural canvas textures. Everything is generated in code (no image assets)
 * and memoized per key so every room shares a single GPU upload.
 */

const cache = new Map<string, CanvasTexture>();

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas context unavailable');
  return [canvas, ctx];
}

function finish(
  key: string,
  canvas: HTMLCanvasElement,
  opts: { repeat?: [number, number]; color?: boolean } = {},
): CanvasTexture {
  const tex = new CanvasTexture(canvas);
  if (opts.color !== false) tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  tex.generateMipmaps = true;
  tex.minFilter = LinearMipmapLinearFilter;
  tex.magFilter = LinearFilter;
  if (opts.repeat) {
    tex.wrapS = tex.wrapT = RepeatWrapping;
    tex.repeat.set(opts.repeat[0], opts.repeat[1]);
  }
  cache.set(key, tex);
  return tex;
}

/** Deterministic pseudo random so textures are identical every load. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function shade(hex: string, amt: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, ((n >> 16) & 255) + amt));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
  const b = Math.max(0, Math.min(255, (n & 255) + amt));
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}

/** Walnut plank flooring in running bond with grain, knots and gaps. */
export function getWoodFloorTexture(): CanvasTexture {
  const hit = cache.get('floor');
  if (hit) return hit;
  const size = 1024;
  const [canvas, ctx] = makeCanvas(size, size);
  const rand = rng(11);
  ctx.fillStyle = '#1c110d';
  ctx.fillRect(0, 0, size, size);
  const plankH = 64;
  const rows = size / plankH;
  for (let r = 0; r < rows; r++) {
    let x = -rand() * 400;
    while (x < size) {
      const len = 380 + rand() * 260;
      const tone = (rand() - 0.5) * 34;
      const base = shade('#4a2f24', tone);
      ctx.fillStyle = base;
      ctx.fillRect(x + 2, r * plankH + 2, len - 4, plankH - 4);
      // grain lines
      for (let g = 0; g < 26; g++) {
        const gy = r * plankH + 4 + rand() * (plankH - 8);
        ctx.strokeStyle = `rgba(${rand() > 0.5 ? '20,10,6' : '110,70,48'},${0.1 + rand() * 0.18})`;
        ctx.lineWidth = 0.6 + rand() * 1.2;
        ctx.beginPath();
        ctx.moveTo(x + 3, gy);
        const wob = (rand() - 0.5) * 4;
        ctx.bezierCurveTo(x + len * 0.3, gy + wob, x + len * 0.6, gy - wob, x + len - 3, gy + wob * 0.4);
        ctx.stroke();
      }
      // gloss gradient across plank
      const grad = ctx.createLinearGradient(0, r * plankH, 0, (r + 1) * plankH);
      grad.addColorStop(0, 'rgba(255,220,180,0.07)');
      grad.addColorStop(1, 'rgba(0,0,0,0.12)');
      ctx.fillStyle = grad;
      ctx.fillRect(x + 2, r * plankH + 2, len - 4, plankH - 4);
      x += len;
    }
  }
  return finish('floor', canvas, { repeat: [3, 3] });
}

/** Greyscale grain used as a bump map for woods. */
export function getWoodBumpTexture(): CanvasTexture {
  const hit = cache.get('woodbump');
  if (hit) return hit;
  const [canvas, ctx] = makeCanvas(512, 512);
  const rand = rng(5);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 520; i++) {
    const y = rand() * 512;
    ctx.strokeStyle = `rgba(${rand() > 0.5 ? 40 : 200},${rand() > 0.5 ? 40 : 200},${
      rand() > 0.5 ? 40 : 200
    },0.12)`;
    ctx.lineWidth = 0.5 + rand() * 1.4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + (rand() - 0.5) * 6, 340, y + (rand() - 0.5) * 6, 512, y);
    ctx.stroke();
  }
  return finish('woodbump', canvas, { repeat: [2, 2], color: false });
}

/** Polished walnut desk grain (colour). */
export function getDeskWoodTexture(): CanvasTexture {
  const hit = cache.get('desk');
  if (hit) return hit;
  const [canvas, ctx] = makeCanvas(1024, 512);
  const rand = rng(23);
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#53352a');
  g.addColorStop(0.5, '#43291f');
  g.addColorStop(1, '#4e3126');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 380; i++) {
    const y = rand() * 512;
    ctx.strokeStyle = `rgba(${rand() > 0.5 ? '25,12,8' : '140,92,64'},${0.08 + rand() * 0.2})`;
    ctx.lineWidth = 0.6 + rand() * 2.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    const a = (rand() - 0.5) * 18;
    ctx.bezierCurveTo(340, y + a, 680, y - a, 1024, y + a * 0.3);
    ctx.stroke();
  }
  return finish('desk', canvas);
}

/** Woven Persian-style rug in burgundy / ivory / gold / deep brown. */
export function getRugTexture(): CanvasTexture {
  const hit = cache.get('rug');
  if (hit) return hit;
  const S = 1024;
  const [canvas, ctx] = makeCanvas(S, S);
  const rand = rng(77);
  ctx.fillStyle = PALETTE.burgundy;
  ctx.fillRect(0, 0, S, S);
  // woven noise
  for (let i = 0; i < 30000; i++) {
    ctx.fillStyle = `rgba(${rand() > 0.5 ? '255,235,220' : '0,0,0'},${rand() * 0.05})`;
    ctx.fillRect(rand() * S, rand() * S, 2, 2);
  }
  const frame = (inset: number, w: number, color: string) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.strokeRect(inset, inset, S - inset * 2, S - inset * 2);
  };
  frame(30, 10, PALETTE.gold);
  frame(54, 4, PALETTE.ivory);
  frame(150, 4, PALETTE.gold);
  frame(160, 2, PALETTE.ivory);
  // border motif band
  ctx.save();
  ctx.translate(S / 2, S / 2);
  for (let side = 0; side < 4; side++) {
    ctx.save();
    ctx.rotate((side * Math.PI) / 2);
    for (let i = -8; i <= 8; i++) {
      const x = i * 56;
      ctx.fillStyle = i % 2 ? PALETTE.dustyRose : PALETTE.ivory;
      ctx.beginPath();
      ctx.moveTo(x, -S / 2 + 72);
      ctx.lineTo(x + 18, -S / 2 + 100);
      ctx.lineTo(x, -S / 2 + 128);
      ctx.lineTo(x - 18, -S / 2 + 100);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = PALETTE.gold;
      ctx.beginPath();
      ctx.arc(x, -S / 2 + 100, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  // central medallion
  const ring = (r: number, c: string, w: number) => {
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  };
  ctx.fillStyle = shade('#551F36', -18);
  ctx.beginPath();
  ctx.arc(0, 0, 250, 0, Math.PI * 2);
  ctx.fill();
  ring(250, PALETTE.gold, 6);
  ring(232, PALETTE.ivory, 2);
  ring(120, PALETTE.dustyRose, 3);
  for (let k = 0; k < 16; k++) {
    ctx.save();
    ctx.rotate((k * Math.PI) / 8);
    ctx.fillStyle = k % 2 ? PALETTE.gold : PALETTE.blush;
    ctx.beginPath();
    ctx.ellipse(0, -185, 16, 52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4;
    ctx.lineTo(Math.cos(a) * 96, Math.sin(a) * 96);
    const b = a + Math.PI / 8;
    ctx.lineTo(Math.cos(b) * 46, Math.sin(b) * 46);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // scattered corner florets
  for (const [cx, cy] of [
    [330, 330],
    [694, 330],
    [330, 694],
    [694, 694],
  ] as const) {
    ctx.fillStyle = PALETTE.dustyRose;
    for (let k = 0; k < 6; k++) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((k * Math.PI) / 3);
      ctx.beginPath();
      ctx.ellipse(0, -22, 8, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  return finish('rug', canvas);
}

/** Subtle plaster with fine mottling for the walls. */
export function getPlasterTexture(): CanvasTexture {
  const hit = cache.get('plaster');
  if (hit) return hit;
  const [canvas, ctx] = makeCanvas(512, 512);
  const rand = rng(3);
  ctx.fillStyle = PALETTE.ivory;
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 14000; i++) {
    ctx.fillStyle = `rgba(${rand() > 0.5 ? '120,90,70' : '255,255,255'},${rand() * 0.035})`;
    const s = 1 + rand() * 5;
    ctx.fillRect(rand() * 512, rand() * 512, s, s);
  }
  return finish('plaster', canvas, { repeat: [3, 2] });
}

/** Dark blotter leather. */
export function getLeatherTexture(): CanvasTexture {
  const hit = cache.get('leather');
  if (hit) return hit;
  const [canvas, ctx] = makeCanvas(256, 256);
  const rand = rng(41);
  ctx.fillStyle = '#4a1a2c';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4000; i++) {
    ctx.fillStyle = `rgba(0,0,0,${rand() * 0.14})`;
    ctx.beginPath();
    ctx.arc(rand() * 256, rand() * 256, 0.6 + rand() * 1.4, 0, Math.PI * 2);
    ctx.fill();
  }
  return finish('leather', canvas, { repeat: [2, 2] });
}

/**
 * Stationary number plate that sits behind the rotating finger wheel.
 * Digit positions mirror src/utils/dialGeometry.ts (rest angles, clockwise from 12 o'clock).
 */
export function getNumberPlateTexture(
  holes: readonly { digit: number; restAngleDeg: number }[],
  ringRadiusRatio: number,
): CanvasTexture {
  const S = 1024;
  const [canvas, ctx] = makeCanvas(S, S);
  const draw = () => {
    ctx.clearRect(0, 0, S, S);
    const grad = ctx.createRadialGradient(S / 2, S / 2, 40, S / 2, S / 2, S / 2);
    grad.addColorStop(0, '#fbf5ec');
    grad.addColorStop(1, '#e9dccb');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.burgundy;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${S * 0.1}px "Cormorant Garamond", Georgia, serif`;
    for (const h of holes) {
      const a = (h.restAngleDeg * Math.PI) / 180;
      const r = (S / 2) * ringRadiusRatio;
      ctx.fillText(String(h.digit), S / 2 + Math.sin(a) * r, S / 2 - Math.cos(a) * r + S * 0.006);
    }
  };
  draw();
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  // Redraw once webfonts are ready so the numerals use Cormorant Garamond.
  if (typeof document !== 'undefined' && document.fonts?.load) {
    void document.fonts.load('700 40px "Cormorant Garamond"').then(() => {
      draw();
      tex.needsUpdate = true;
    });
  }
  return tex;
}

/** Ivory centre badge printed on the dial. */
export function getDialBadgeTexture(): CanvasTexture {
  const S = 512;
  const [canvas, ctx] = makeCanvas(S, S);
  const draw = () => {
    ctx.clearRect(0, 0, S, S);
    const grad = ctx.createRadialGradient(S / 2, S / 2, 10, S / 2, S / 2, S / 2);
    grad.addColorStop(0, '#fffaf2');
    grad.addColorStop(1, '#eadcc6');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(S / 2, S / 2, S / 2 - 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = PALETTE.burgundy;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${S * 0.1}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText('THE DEVELOPER', S / 2, S * 0.36);
    ctx.fillText('HOTLINE', S / 2, S * 0.47);
    ctx.font = `italic 600 ${S * 0.072}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillStyle = '#8a4a5e';
    ctx.fillText('one call.', S / 2, S * 0.6);
    ctx.fillText('a world of code.', S / 2, S * 0.68);
  };
  draw();
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  if (typeof document !== 'undefined' && document.fonts?.load) {
    void document.fonts.load('700 40px "Cormorant Garamond"').then(() => {
      draw();
      tex.needsUpdate = true;
    });
  }
  return tex;
}

/** Abstract framed artwork: a burgundy/blush composition with a typographic code mark. */
export function getArtTexture(variant: 0 | 1 | 2): CanvasTexture {
  const key = `art${variant}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const [canvas, ctx] = makeCanvas(512, 640);
  ctx.fillStyle = PALETTE.ivory;
  ctx.fillRect(0, 0, 512, 640);
  if (variant === 0) {
    ctx.fillStyle = PALETTE.blush;
    ctx.beginPath();
    ctx.arc(256, 250, 170, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.burgundy;
    ctx.font = '700 190px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('{ }', 256, 262);
    ctx.font = 'italic 600 34px Georgia, serif';
    ctx.fillText('one call.', 256, 520);
  } else if (variant === 1) {
    ctx.fillStyle = PALETTE.burgundy;
    ctx.fillRect(60, 60, 392, 520);
    ctx.fillStyle = PALETTE.gold;
    ctx.fillRect(100, 100, 312, 3);
    ctx.fillRect(100, 537, 312, 3);
    ctx.fillStyle = PALETTE.ivory;
    ctx.font = '700 120px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('</>', 256, 300);
    ctx.font = '500 26px Georgia, serif';
    ctx.fillText('K · M', 256, 470);
  } else {
    ctx.fillStyle = PALETTE.dustyRose;
    ctx.fillRect(0, 380, 512, 260);
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath();
    ctx.arc(256, 300, 110, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = PALETTE.burgundy;
    for (let i = 0; i < 5; i++) ctx.fillRect(90 + i * 74, 420 + (i % 2) * 40, 40, 160);
  }
  return finish(key, canvas);
}

export function disposeAllTextures() {
  cache.forEach((t) => t.dispose());
  cache.clear();
}

/** Warm cork board surface. */
export function getCorkTexture(): CanvasTexture {
  const hit = cache.get('cork');
  if (hit) return hit;
  const [canvas, ctx] = makeCanvas(512, 512);
  const rand = rng(91);
  ctx.fillStyle = '#a97c50';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 9000; i++) {
    const tone = rand();
    ctx.fillStyle = tone > 0.5 ? `rgba(70,40,18,${rand() * 0.35})` : `rgba(235,195,140,${rand() * 0.3})`;
    ctx.beginPath();
    ctx.arc(rand() * 512, rand() * 512, 0.8 + rand() * 2.8, 0, Math.PI * 2);
    ctx.fill();
  }
  return finish('cork', canvas, { repeat: [3, 1.5] });
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const words = text.replace(/\s+/g, ' ').trim().split(' ');
  const lines: string[] = [];
  let line = '';
  for (let i = 0; i < words.length; i += 1) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = words[i];
      if (lines.length === maxLines) break;
    } else {
      line = test;
    }
  }
  if (lines.length < maxLines && line) lines.push(line);
  // ellipsis if truncated
  const consumed = lines.join(' ').split(' ').length;
  if (consumed < words.length && lines.length) {
    let last = lines[lines.length - 1];
    while (last.length > 1 && ctx.measureText(last + '…').width > maxWidth) last = last.slice(0, -1);
    lines[lines.length - 1] = last.replace(/[ ,.;:—-]+$/, '') + '…';
  }
  return lines;
}

export interface CardTextureSpec {
  tag: string;
  title: string;
  summary: string;
  badge?: string;
  placeholder?: boolean;
  index?: number;
}

/** Evidence card printed like an index card / case note. */
export function createCardTexture(spec: CardTextureSpec): CanvasTexture {
  const W = 640;
  const H = 448;
  const [canvas, ctx] = makeCanvas(W, H);
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#fbf5ea');
    g.addColorStop(1, '#efe3cf');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    // faint ruled lines
    ctx.strokeStyle = 'rgba(85,31,54,0.08)';
    ctx.lineWidth = 1;
    for (let y = 210; y < H - 30; y += 30) {
      ctx.beginPath();
      ctx.moveTo(34, y);
      ctx.lineTo(W - 34, y);
      ctx.stroke();
    }
    // header band
    ctx.fillStyle = PALETTE.burgundy;
    ctx.fillRect(0, 0, W, 54);
    ctx.fillStyle = PALETTE.gold;
    ctx.font = '600 24px "JetBrains Mono", ui-monospace, monospace';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(spec.tag.toUpperCase().slice(0, 34), 28, 28);
    // title
    ctx.fillStyle = PALETTE.brown;
    ctx.font = '700 46px "Cormorant Garamond", Georgia, serif';
    ctx.textBaseline = 'alphabetic';
    const tl = wrapText(ctx, spec.title, W - 68, 2);
    tl.forEach((l, i) => ctx.fillText(l, 34, 112 + i * 48));
    // summary
    ctx.fillStyle = '#5a4640';
    ctx.font = '500 25px "Plus Jakarta Sans", system-ui, sans-serif';
    const sy = 112 + tl.length * 48 + 22;
    const sl = wrapText(ctx, spec.summary, W - 68, tl.length > 1 ? 4 : 5);
    sl.forEach((l, i) => ctx.fillText(l, 34, sy + i * 31));
    // badge
    if (spec.badge) {
      ctx.font = '600 20px "JetBrains Mono", ui-monospace, monospace';
      const bw = ctx.measureText(spec.badge.toUpperCase()).width + 28;
      ctx.save();
      ctx.translate(W - bw - 26, H - 46);
      ctx.rotate(-0.04);
      ctx.strokeStyle = spec.placeholder ? '#8a6d3b' : '#8c2340';
      ctx.fillStyle = spec.placeholder ? '#8a6d3b' : '#8c2340';
      ctx.lineWidth = 3;
      ctx.strokeRect(0, 0, bw, 34);
      ctx.textBaseline = 'middle';
      ctx.fillText(spec.badge.toUpperCase(), 14, 18);
      ctx.restore();
    }
    ctx.fillStyle = 'rgba(85,31,54,0.55)';
    ctx.font = '600 17px "JetBrains Mono", ui-monospace, monospace';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('CLICK TO OPEN ?', 34, H - 22);
  };
  draw();
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  if (typeof document !== 'undefined' && document.fonts?.load) {
    void Promise.all([
      document.fonts.load('700 40px "Cormorant Garamond"'),
      document.fonts.load('500 20px "Plus Jakarta Sans"'),
      document.fonts.load('600 20px "JetBrains Mono"'),
    ]).then(() => {
      draw();
      tex.needsUpdate = true;
    });
  }
  return tex;
}

/** Label printed on the lid of a case folder. */
export function createFolderLabelTexture(tag: string, title: string, badge?: string): CanvasTexture {
  const W = 512;
  const H = 700;
  const [canvas, ctx] = makeCanvas(W, H);
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#d2b07d';
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 2500; i++) {
      ctx.fillStyle = `rgba(90,60,30,${Math.random() * 0.05})`;
      ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2);
    }
    ctx.fillStyle = '#f3e7d0';
    ctx.fillRect(40, 60, W - 80, 250);
    ctx.strokeStyle = 'rgba(85,31,54,0.5)';
    ctx.lineWidth = 3;
    ctx.strokeRect(40, 60, W - 80, 250);
    ctx.fillStyle = PALETTE.burgundy;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '700 34px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillText(tag.toUpperCase(), W / 2, 114);
    ctx.fillStyle = PALETTE.brown;
    ctx.font = '700 44px "Cormorant Garamond", Georgia, serif';
    const lines = wrapText(ctx, title, W - 120, 3);
    lines.forEach((l, i) => ctx.fillText(l, W / 2, 170 + i * 46));
    if (badge) {
      ctx.save();
      ctx.translate(W / 2, 470);
      ctx.rotate(-0.12);
      ctx.strokeStyle = '#8c2340';
      ctx.fillStyle = '#8c2340';
      ctx.lineWidth = 7;
      ctx.font = '700 38px "JetBrains Mono", ui-monospace, monospace';
      const w = ctx.measureText(badge.toUpperCase()).width + 44;
      ctx.strokeRect(-w / 2, -42, w, 70);
      ctx.fillText(badge.toUpperCase(), 0, 8);
      ctx.restore();
    }
  };
  draw();
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  if (typeof document !== 'undefined' && document.fonts?.load) {
    void Promise.all([
      document.fonts.load('700 40px "Cormorant Garamond"'),
      document.fonts.load('700 30px "JetBrains Mono"'),
    ]).then(() => {
      draw();
      tex.needsUpdate = true;
    });
  }
  return tex;
}

/** Small text label for architecture nodes (colour depends on implementation stage). */
export function createNodeTexture(label: string, kind: string, stage: string): CanvasTexture {
  const W = 512;
  const H = 280;
  const [canvas, ctx] = makeCanvas(W, H);
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const planned = stage === 'planned';
    ctx.fillStyle = planned ? '#f6ecdc' : stage === 'in-progress' ? '#f0d9dc' : '#f3e6c6';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = planned ? '#8a6d3b' : PALETTE.burgundy;
    ctx.lineWidth = 6;
    if (planned) ctx.setLineDash([22, 14]);
    ctx.strokeRect(12, 12, W - 24, H - 24);
    ctx.setLineDash([]);
    ctx.fillStyle = PALETTE.burgundy;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '600 28px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillText(kind.toUpperCase(), W / 2, 66);
    ctx.fillStyle = PALETTE.brown;
    ctx.font = '700 44px "Cormorant Garamond", Georgia, serif';
    const lines = wrapText(ctx, label, W - 70, 2);
    lines.forEach((l, i) => ctx.fillText(l, W / 2, 130 + i * 48));
    ctx.fillStyle = planned ? '#8a6d3b' : '#8c2340';
    ctx.font = '700 26px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillText(stage.replace('-', ' ').toUpperCase(), W / 2, H - 34);
  };
  draw();
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  if (typeof document !== 'undefined' && document.fonts?.load) {
    void Promise.all([
      document.fonts.load('700 40px "Cormorant Garamond"'),
      document.fonts.load('600 20px "JetBrains Mono"'),
    ]).then(() => {
      draw();
      tex.needsUpdate = true;
    });
  }
  return tex;
}

/** Drafting paper with a fine gold grid. */
export function getDraftingPaperTexture(): CanvasTexture {
  const hit = cache.get('drafting');
  if (hit) return hit;
  const [canvas, ctx] = makeCanvas(1024, 512);
  ctx.fillStyle = '#f1e6d3';
  ctx.fillRect(0, 0, 1024, 512);
  ctx.strokeStyle = 'rgba(138,109,59,0.22)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1024; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y <= 512; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(85,31,54,0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, 1004, 492);
  return finish('drafting', canvas);
}
