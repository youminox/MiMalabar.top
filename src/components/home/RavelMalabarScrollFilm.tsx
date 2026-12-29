"use client";

import { useEffect, useRef } from "react";

const SKY_HEX_361 =
  "e4d9d4e4d9d4e5d9d4e5d9d4e5dad4e5dad4e5dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e5d9d4e5d9d4e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d7d2e4d7d1e4d7d1e4d7d1e4d7d1e3d7d1e3d7d1e3d7d1e3d6d1e3d6d0e3d6d0e3d6d0e2d5d0e2d5cfe2d4cfe2d4cfe2d4cee1d3cee1d3cee1d2cee1d2cee1d2cde0d1cde0d1cde0d1cde0d1cde0d1cde0d1cde1d1cde1d1cde1d1cde1d1cde1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d0cde2d0cde1d0cde1d0cde1cfcce0cfcce0cfcbdfcecbdfcecadfcdcadecdc9deccc8deccc8deccc7decbc7dfcbc7dfcbc6e0cbc6e1cbc5e2cbc5e3cbc5e4ccc4e5ccc4e6ccc4e7cdc4e8cdc4e9cdc4eacec4eacec4eacec4ebcec4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebd0c4ecd0c4ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ebd0c4ebcfc4ebcfc4ebcfc4eacec3eacec3eacec3e9cdc2e9cdc2e9cdc1e8ccc1e8ccc1e7cbc0e7cabfe6c9bee3c6bbdcc0b7d2b7b1c5adacb9a3a6ad9aa1a3919d9889998c819580799174718e69698b6064895d62895f658a666b8d7072907b7a938481968d8897968e99a1949aac9b9cb7a29ec2a8a0caaea2cfb1a3d2b3a4d3b4a4d4b5a4d4b4a4d3b4a4d3b4a4d2b3a3d1b3a3cfb2a2ceb0a1ccaf9fcbae9ecaad9dcaac9dc9ac9dc9ac9dc9ad9dcaad9ecaae9fcbafa0cbb0a1ccb1a2ccb2a3cdb2a4cdb3a4cdb3a5cdb4a6cdb4a6cdb4a6cdb4a6cdb4a7ccb4a7ccb3a6cbb3a6cbb3a6cab2a6cab2a6c9b2a6c9b1a5c8b1a5c7b0a5c6b0a5c5afa4c4afa4c3aea4c2aea4c2ada4c1ada5c1aea6c1aea6c1afa7c1afa9c2b0aac3b2abc4b3adc5b5afc7b7b1c9b9b3cbbbb5cdbdb7cfbfb9d1c1bad3c3bcd5c5bed7c6c0d8c8c1dacac3dbcbc4ddcdc5decec7dfcfc8e0d0c9e1d1cae2d2cbe3d2cbe3d3cce4d4cce4d4cde5d4cde5d5cee5d5cee6d5cee6d6cee6d6cfe6d6cfe6d6cfe6d6cfe7d6cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cf";

const TIME_CURVE: [number, number][] = [
  [0, 0],
  [0.5, 0.9],
  [1.4, 4.75],
  [2.1, 5.2],
  [2.9, 6.95],
  [3.6, 7.9],
  [4.2, 10.7],
  [4.6, 11.25],
  [5.25, 14.2],
  [6, 15],
];

const ZOOM_CURVE: [number, number][] = [
  [0, 0.62],
  [8.6, 0.62],
  [10.2, 0.3],
  [11.4, 0.3],
  [13.6, 0.7],
  [15, 0.7],
];

const PAN_CURVE: [number, number][] = [
  [0, 0.6],
  [2, 0.58],
  [4.2, 0.4],
  [5.6, 0.36],
  [7, 0.66],
  [8.6, 0.68],
  [10.2, 0.56],
  [11.4, 0.56],
  [13.6, 0.5],
  [15, 0.5],
];

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function seg(s: number, a: number, b: number): number {
  if (b === a) return s >= b ? 1 : 0;
  return clamp((s - a) / (b - a), 0, 1);
}

function easeOutCubic(k: number): number {
  const r = 1 - k;
  return 1 - r * r * r;
}

function lerp(a: number, b: number, k: number): number {
  return a + (b - a) * k;
}

function makeMonotoneHermite(pts: [number, number][]) {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    }
  }

  return (x: number): number => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1];
  };
}

const evalFilmTime = makeMonotoneHermite(TIME_CURVE);
const evalZoom = makeMonotoneHermite(ZOOM_CURVE);
const evalPan = makeMonotoneHermite(PAN_CURVE);

function getSkyColor(frameIdx: number): string {
  const idx = clamp(Math.round(frameIdx), 0, 360);
  return `#${SKY_HEX_361.slice(idx * 6, idx * 6 + 6)}`;
}

function drawStitchedBall(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  fill = "#c8101a",
  seam = "#7d070d"
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);

  // Soft drop shadow
  ctx.fillStyle = "rgba(16, 13, 12, 0.16)";
  ctx.beginPath();
  ctx.ellipse(r * 0.12, r * 0.18, r * 0.98, r * 0.94, 0, 0, Math.PI * 2);
  ctx.fill();

  // Main sphere gradient
  const grad = ctx.createRadialGradient(-r * 0.32, -r * 0.34, r * 0.08, 0, 0, r);
  grad.addColorStop(0, fill === "#c8101a" ? "#ec2b36" : "#3a5ee0");
  grad.addColorStop(0.55, fill);
  grad.addColorStop(1, seam);

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  // 12-panel leather seam curves
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.strokeStyle = seam;
  ctx.lineWidth = Math.max(1.6, r * 0.055);
  ctx.lineCap = "round";

  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(-r * 1.1, i * r * 0.36);
    ctx.bezierCurveTo(
      -r * 0.35,
      i * r * 0.36 + r * 0.28,
      r * 0.35,
      i * r * 0.36 - r * 0.28,
      r * 1.1,
      i * r * 0.36
    );
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(-r * 0.3, -r * 1.1);
  ctx.bezierCurveTo(r * 0.28, -r * 0.35, -r * 0.28, r * 0.35, r * 0.3, r * 1.1);
  ctx.stroke();

  // Tactile specular sheen
  ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
  ctx.beginPath();
  ctx.ellipse(-r * 0.32, -r * 0.32, r * 0.28, r * 0.16, -0.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.restore();
}

function drawDiabolo(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  tilt: number,
  spin: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.scale(scale, scale);

  // Taut string curving beneath the axle
  ctx.strokeStyle = "#f7efe9";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-220, -140);
  ctx.quadraticCurveTo(-50, 26, 0, 14);
  ctx.quadraticCurveTo(50, 26, 220, -135);
  ctx.stroke();

  // Left and right translucent cobalt cups
  const cupGradL = ctx.createLinearGradient(-90, -70, 0, 70);
  cupGradL.addColorStop(0, "#1c49e0");
  cupGradL.addColorStop(1, "#0a2a9c");
  ctx.fillStyle = cupGradL;
  ctx.beginPath();
  ctx.moveTo(-12, -16);
  ctx.lineTo(-92, -62);
  ctx.ellipse(-92, 0, 18, 62, 0, -Math.PI / 2, Math.PI / 2, true);
  ctx.lineTo(-12, 16);
  ctx.closePath();
  ctx.fill();

  const cupGradR = ctx.createLinearGradient(0, -70, 90, 70);
  cupGradR.addColorStop(0, "#0a2a9c");
  cupGradR.addColorStop(1, "#2a5bff");
  ctx.fillStyle = cupGradR;
  ctx.beginPath();
  ctx.moveTo(12, -16);
  ctx.lineTo(92, -62);
  ctx.ellipse(92, 0, 18, 62, 0, -Math.PI / 2, Math.PI / 2, false);
  ctx.lineTo(12, 16);
  ctx.closePath();
  ctx.fill();

  // Metallic triple-bearing axle hub
  ctx.fillStyle = "#ece0d8";
  ctx.fillRect(-14, -14, 28, 28);
  ctx.strokeStyle = "#c8101a";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 10, spin, spin + Math.PI * 1.4);
  ctx.stroke();

  ctx.restore();
}

function drawJugglingClub(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  angle: number,
  bodyColor = "#ece0d8",
  stripeColor = "#c8101a"
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  // Knob
  ctx.fillStyle = "#100d0c";
  ctx.beginPath();
  ctx.arc(0, 98, 12, 0, Math.PI * 2);
  ctx.fill();

  // Wrapped handle
  ctx.fillStyle = "#f7efe9";
  ctx.fillRect(-7, 20, 14, 76);
  ctx.strokeStyle = "#d1c1b8";
  ctx.lineWidth = 2;
  for (let yy = 28; yy < 92; yy += 12) {
    ctx.beginPath();
    ctx.moveTo(-7, yy);
    ctx.lineTo(7, yy + 6);
    ctx.stroke();
  }

  // Tapered club body
  ctx.fillStyle = bodyColor;
  ctx.beginPath();
  ctx.moveTo(-8, 20);
  ctx.quadraticCurveTo(-28, -32, -22, -88);
  ctx.quadraticCurveTo(0, -104, 22, -88);
  ctx.quadraticCurveTo(28, -32, 8, 20);
  ctx.closePath();
  ctx.fill();

  // Crimson center foil band
  ctx.fillStyle = stripeColor;
  ctx.fillRect(-23, -52, 46, 16);

  // Top EVA bumper
  ctx.fillStyle = "#100d0c";
  ctx.beginPath();
  ctx.ellipse(0, -92, 18, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawJugglingRing(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  rot: number,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(8, rx * 0.22);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawArtistSilhouette(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  scale: number,
  outfitColor: string,
  accentColor: string,
  pose: "balls" | "diabolo" | "clubs"
) {
  ctx.save();
  ctx.translate(cx, baseY);
  ctx.scale(scale, scale);

  // Torso jumper/tunic
  ctx.fillStyle = outfitColor;
  ctx.beginPath();
  ctx.moveTo(-72, 180);
  ctx.lineTo(-56, -24);
  ctx.quadraticCurveTo(0, -48, 56, -24);
  ctx.lineTo(72, 180);
  ctx.closePath();
  ctx.fill();

  // Horizontal stripe motif referencing juggling arcs
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(-58, 36);
  ctx.quadraticCurveTo(0, 8, 58, 36);
  ctx.stroke();

  // Head & smiling expression
  ctx.fillStyle = "#d9a98b";
  ctx.beginPath();
  ctx.arc(0, -82, 42, 0, Math.PI * 2);
  ctx.fill();

  // Hair cap
  ctx.fillStyle = "#100d0c";
  ctx.beginPath();
  ctx.arc(0, -90, 43, Math.PI, Math.PI * 2);
  ctx.fill();

  // Eyes & smile
  ctx.fillStyle = "#100d0c";
  ctx.beginPath();
  ctx.arc(-14, -84, 3.5, 0, Math.PI * 2);
  ctx.arc(14, -84, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#100d0c";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -76, 13, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Raised arms + prop hint
  ctx.strokeStyle = outfitColor;
  ctx.lineWidth = 22;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-50, 0);
  ctx.lineTo(-96, pose === "diabolo" ? -34 : -48);
  ctx.moveTo(50, 0);
  ctx.lineTo(96, pose === "clubs" ? -64 : -44);
  ctx.stroke();

  if (pose === "balls") {
    drawStitchedBall(ctx, -98, -86, 22, 0.4, "#c8101a", "#7d070d");
    drawStitchedBall(ctx, 98, -80, 22, -0.6, "#c8101a", "#7d070d");
  } else if (pose === "diabolo") {
    drawDiabolo(ctx, 0, -172, 0.42, 0.08, 1.2);
  } else {
    drawJugglingClub(ctx, 108, -118, 0.56, 0.35, "#f4e8e0", "#c8101a");
  }

  ctx.restore();
}

/**
 * Draws a 16:9 circus & juggling scroll-film frame (1600x900 virtual coordinates)
 * faithful to Ravel's 5-act visual cadence adapted to MiMalabar.top.
 */
function renderMalabarSceneToVirtual(ctx: CanvasRenderingContext2D, t: number) {
  const W = 1600;
  const H = 900;
  const frameIdx = clamp(Math.round(t * 24), 0, 360);
  const sky = getSkyColor(frameIdx);

  // Base sky backdrop
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Subtle woven linen grain bands
  ctx.fillStyle = "rgba(16, 13, 12, 0.025)";
  for (let y = 0; y < H; y += 18) {
    ctx.fillRect(0, y, W, 2);
  }

  const p1 = seg(t, 0, 3.8); // Cream hills + opening crimson ball throw
  const p2 = seg(t, 3.2, 6.6); // Cobalt wave + diabolo & clubs
  const p3 = seg(t, 6.0, 9.6); // Amber/ochre dunes + cascade & rings
  const p4 = seg(t, 9.2, 12.2); // Pullback revealing Siteswap arcs
  const p5 = seg(t, 11.8, 15.0); // Final reveal: three smiling artists

  // ACT 1: Cream undulating tactile hills (0 -> 4.2s)
  const act1Alpha = 1 - seg(t, 3.6, 5.2);
  if (act1Alpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = act1Alpha;

    // Back hill
    ctx.fillStyle = "#dfd0c6";
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, 560);
    ctx.bezierCurveTo(380, 420, 740, 620, 1160, 460);
    ctx.bezierCurveTo(1380, 380, 1520, 470, W, 440);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Foreground warm cream hill with stitched contour ribs
    ctx.fillStyle = "#efe4dc";
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, 650);
    ctx.bezierCurveTo(420, 540, 860, 740, 1340, 580);
    ctx.bezierCurveTo(1480, 540, 1560, 590, W, 610);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(122, 74, 0, 0.14)";
    ctx.lineWidth = 3;
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.moveTo(0, 690 + k * 42);
      ctx.bezierCurveTo(460, 590 + k * 36, 920, 770 + k * 30, W, 640 + k * 35);
      ctx.stroke();
    }

    // Crimson parabolic throw trail
    const ballX = lerp(890, 1460, easeOutCubic(p1));
    const ballY = lerp(520, 290, Math.sin(p1 * Math.PI * 0.85)) - p1 * 40;
    const ballR = lerp(118, 66, p1);

    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(120, 790);
    ctx.bezierCurveTo(440, 610, 640, 340, ballX, ballY);
    ctx.stroke();

    // Secondary companion cascade balls in soft distance
    drawStitchedBall(ctx, 1180 - p1 * 180, 410 + p1 * 90, 36, p1 * 4, "#0a2a9c", "#05175c");
    drawStitchedBall(ctx, ballX, ballY, ballR, p1 * 5.5, "#c8101a", "#7d070d");

    ctx.restore();
  }

  // ACT 2: Deep Cobalt Wave + Triple-Bearing Diabolo & Clubs (3.2 -> 7.0s)
  const act2Alpha = seg(t, 3.0, 4.4) * (1 - seg(t, 6.3, 7.6));
  if (act2Alpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = act2Alpha;

    // Cobalt wave layers
    const waveShift = p2 * 180;
    ctx.fillStyle = "#0a2a9c";
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, 470);
    ctx.bezierCurveTo(340, 310 - waveShift * 0.2, 660, 610, 1080, 390);
    ctx.bezierCurveTo(1320, 270, 1490, 420, W, 370);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#163ec4";
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, 620);
    ctx.bezierCurveTo(410, 500, 820, 720, 1250, 540);
    ctx.bezierCurveTo(1420, 470, 1530, 540, W, 520);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Crimson trajectory arc soaring over cobalt wave
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-40, 540);
    ctx.bezierCurveTo(280, 180, 740, 140, 1280, 420);
    ctx.stroke();

    // Featured diabolo on the left-center + spinning clubs
    drawDiabolo(ctx, 410 + p2 * 60, 440 - Math.sin(p2 * Math.PI) * 55, 1.35, -0.18 + p2 * 0.25, t * 8);
    drawJugglingClub(ctx, 1140, 260 + p2 * 50, 1.05, -0.6 + p2 * 3.1, "#ece0d8", "#c8101a");
    drawStitchedBall(ctx, 560 + p2 * 120, 220 + Math.sin(p2 * Math.PI) * 30, 46, t * 3, "#c8101a", "#7d070d");

    ctx.restore();
  }

  // ACT 3: Warm Amber / Ochre Dunes + Cascade & Rings (6.0 -> 10.2s)
  const act3Alpha = seg(t, 5.8, 7.1) * (1 - seg(t, 9.2, 10.6));
  if (act3Alpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = act3Alpha;

    // Warm ochre dunes
    ctx.fillStyle = "#d9a75c";
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, 510);
    ctx.bezierCurveTo(440, 360, 860, 620, 1320, 440);
    ctx.bezierCurveTo(1480, 380, 1550, 450, W, 430);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#b57a29";
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, 660);
    ctx.bezierCurveTo(420, 560, 960, 760, W, 590);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Sweeping figure-8 ribbon
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(160, 690);
    ctx.bezierCurveTo(640, 220, 1120, 220, 1460, 620);
    ctx.stroke();

    // Spinning rings & beanbag trio
    drawJugglingRing(ctx, 1080 - p3 * 80, 350, 92, 34, -0.4 + p3 * 1.4, "#ece0d8");
    drawJugglingRing(ctx, 1220 - p3 * 60, 470, 86, 30, 0.5 - p3 * 1.1, "#0a2a9c");
    drawStitchedBall(ctx, 880 + p3 * 180, 540 - Math.sin(p3 * Math.PI) * 180, 62, t * 4, "#c8101a", "#7d070d");

    ctx.restore();
  }

  // ACT 4: Rapid Pullback — Interwoven Siteswap Infinity Bands ("Mira.") (9.2 -> 12.6s)
  const act4Alpha = seg(t, 9.0, 10.3) * (1 - seg(t, 12.2, 13.4));
  if (act4Alpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = act4Alpha;

    // Stacked graphic landscape bands (cream, cobalt, ochre) pulling into a stage tapestry
    const scalePull = lerp(1.3, 0.72, p4);
    ctx.translate(W / 2, H / 2);
    ctx.scale(scalePull, scalePull);

    ctx.fillStyle = "#efe4dc";
    ctx.fillRect(-620, -340, 1240, 220);
    ctx.fillStyle = "#0a2a9c";
    ctx.fillRect(-620, -120, 1240, 230);
    ctx.fillStyle = "#c48a35";
    ctx.fillRect(-620, 110, 1240, 230);

    // Interwoven crimson Siteswap figure-8 arcs across the stacked bands
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-460, 210);
    ctx.bezierCurveTo(-220, -290, 220, -290, 460, 210);
    ctx.bezierCurveTo(220, 280, -220, -280, -460, 210);
    ctx.stroke();

    drawStitchedBall(ctx, 0, -40, 66, p4 * 3.5, "#c8101a", "#7d070d");
    ctx.restore();
  }

  // ACT 5: Wide Warm Reveal — Three Smiling Circus Artists ("Un solo / ritmo.") (11.8 -> 15.0s)
  const act5Alpha = seg(t, 11.8, 13.2);
  if (act5Alpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = act5Alpha;

    // Warm studio backdrop with subtle floor horizon
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, "#e7d7cf");
    bgGrad.addColorStop(1, "#d9c5ba");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Connecting crimson arc ribbon sweeping behind the three artists
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(220, 620);
    ctx.bezierCurveTo(460, 180, 1140, 180, 1380, 620);
    ctx.stroke();

    const rise = lerp(40, 0, easeOutCubic(p5));
    // Left artist (cobalt) · Center artist (cream patterned with crimson) · Right artist (ochre)
    drawArtistSilhouette(ctx, 515, 675 + rise, 0.96, "#0a2a9c", "#ece0d8", "balls");
    drawArtistSilhouette(ctx, 800, 648 + rise, 1.08, "#efe4dc", "#c8101a", "diabolo");
    drawArtistSilhouette(ctx, 1085, 675 + rise, 0.96, "#b57a29", "#100d0c", "clubs");

    // Floating centerpiece red ball crowning the composition
    drawStitchedBall(ctx, 800, 240 + rise * 0.5, 42, t * 2, "#c8101a", "#7d070d");
    ctx.restore();
  }
}

export default function RavelMalabarScrollFilm() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const railBallRef = useRef<HTMLDivElement | null>(null);

  const s0Ref = useRef<HTMLDivElement | null>(null);
  const s1Ref = useRef<HTMLDivElement | null>(null);
  const s2Ref = useRef<HTMLDivElement | null>(null);
  const s3Ref = useRef<HTMLDivElement | null>(null);
  const s4Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const vCanvas = document.createElement("canvas");
    vCanvas.width = 1600;
    vCanvas.height = 900;
    const vCtx = vCanvas.getContext("2d", { alpha: false });
    if (!vCtx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stageH = window.innerHeight || 900;
    let cssW = window.innerWidth || 1440;
    let cssH = stageH;
    let isMobilePortrait = cssW <= 760 || (cssH > cssW && cssW <= 900);

    const measure = () => {
      cssW = window.innerWidth || 1440;
      cssH = window.innerHeight || 900;
      stageH = Math.max(1, cssH);
      isMobilePortrait = cssW <= 760 || (cssH > cssW && cssW <= 900);
      const dprCap = isMobilePortrait ? 2 : 1.5;
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      canvas.width = Math.max(1, Math.round(cssW * dpr));
      canvas.height = Math.max(1, Math.round(cssH * dpr));
    };

    measure();
    window.addEventListener("resize", measure, { passive: true });

    const overlays: { el: HTMLDivElement | null; timings: [number, number, number, number] }[] = [
      { el: s0Ref.current, timings: [-1, -0.5, 0.3, 0.55] },
      { el: s1Ref.current, timings: [1.4, 1.65, 2.05, 2.25] },
      { el: s2Ref.current, timings: [2.85, 3.1, 3.55, 3.75] },
      { el: s3Ref.current, timings: [4.2, 4.32, 4.55, 4.68] },
      { el: s4Ref.current, timings: [5.15, 5.5, 9, 10] },
    ];

    const updateOverlays = (s: number) => {
      for (const item of overlays) {
        const el = item.el;
        if (!el) continue;
        const [inFrom, inTo, outFrom, outTo] = item.timings;
        const visible = s >= inFrom && s <= outTo;
        el.style.visibility = visible ? "visible" : "hidden";
        if (!visible) continue;

        const lines = el.querySelectorAll<HTMLElement>(".ln > span");
        lines.forEach((span, n) => {
          const gap = (inTo - inFrom) * 0.18 * n;
          const a = easeOutCubic(seg(s, inFrom + gap, inTo + gap));
          const b = seg(s, outFrom, outTo);
          const yPct = (1 - a - b * b) * 112;
          span.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0)`;
        });

        const fades = el.querySelectorAll<HTMLElement>("[data-fade]");
        fades.forEach((btn) => {
          const a = easeOutCubic(seg(s, inFrom, inTo));
          const b = seg(s, outFrom, outTo);
          btn.style.opacity = (a * (1 - b)).toFixed(3);
        });
      }
    };

    const drawFrame = (s: number) => {
      let t: number;
      if (reducedMotion) {
        if (s < 0.9) t = 0;
        else if (s < 2.5) t = 121 / 24;
        else if (s < 4.0) t = 183 / 24;
        else if (s < 5.0) t = 264 / 24;
        else t = 360 / 24;
      } else {
        t = evalFilmTime(clamp(s, 0, 6));
      }

      const frameIdx = clamp(Math.round(t * 24), 0, 360);
      renderMalabarSceneToVirtual(vCtx, t);

      const cw = canvas.width;
      const ch = canvas.height;
      const sky = getSkyColor(frameIdx);

      if (isMobilePortrait) {
        const z = evalZoom(t);
        const pan = evalPan(t);
        const drawW = cw / z;
        const drawH = drawW * (9 / 16);
        const x = clamp(cw / 2 - pan * drawW, cw - drawW, 0);
        const y = ch - drawH;

        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, cw, ch);
        ctx.drawImage(vCanvas, x, y, drawW, drawH);

        // Seamless 13% top sky feather
        const fadeH = drawH * 0.13;
        const g = ctx.createLinearGradient(0, y, 0, y + fadeH);
        g.addColorStop(0, sky);
        g.addColorStop(1, "rgba(236, 224, 216, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, y - 2, cw, fadeH + 4);
      } else {
        const imgAspect = 16 / 9;
        const canvasAspect = cw / ch;
        let dw = cw;
        let dh = ch;
        let dx = 0;
        let dy = 0;
        if (canvasAspect > imgAspect) {
          dh = cw / imgAspect;
          dy = (ch - dh) / 2;
        } else {
          dw = ch * imgAspect;
          dx = (cw - dw) / 2;
        }
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, cw, ch);
        ctx.drawImage(vCanvas, dx, dy, dw, dh);
      }
    };

    const updateRail = (s: number) => {
      const rail = railRef.current;
      const ball = railBallRef.current;
      if (!rail || !ball) return;
      const p = clamp(s / 6, 0, 1);
      const railH = Math.max(40, rail.clientHeight - 22);
      ball.style.transform = `translate3d(0, ${(p * railH).toFixed(1)}px, 0) rotate(${(
        p * 900
      ).toFixed(1)}deg)`;
      rail.style.opacity = s > 6.3 ? "0" : "1";
    };

    let s = clamp(window.scrollY / stageH, 0, 8);
    let lastDrawnS = -999;
    let lastTime = performance.now();
    let rafId = 0;

    drawFrame(s);
    updateOverlays(s);
    updateRail(s);

    const tick = (now: number) => {
      const dt = Math.min(0.1, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const goal = Math.max(0, window.scrollY / stageH);
      if (reducedMotion) {
        s = goal;
      } else {
        const next = s + (goal - s) * (1 - Math.exp(-dt / 0.1));
        s = Math.abs(goal - next) < 0.0003 ? goal : next;
      }

      if (Math.abs(s - lastDrawnS) > 0.0002) {
        if (s <= 7.1) {
          drawFrame(s);
          updateOverlays(s);
        }
        updateRail(s);
        window.dispatchEvent(new CustomEvent("mimalabar-film-scroll", { detail: { s } }));
        lastDrawnS = s;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <>
      {/* Fixed Right-Edge Progress Rail with 12-Panel Crimson Juggling Ball */}
      <div ref={railRef} className="ravel-rail" aria-hidden="true">
        <div className="ravel-rail-line" />
        <div ref={railBallRef} className="ravel-rail-ball">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <circle cx="12" cy="12" r="10.5" fill="#c8101a" />
            <path d="M3 8 C8 11, 16 11, 21 8" stroke="#7d070d" strokeWidth="1.2" fill="none" />
            <path d="M2.5 13 C8 16, 16 16, 21.5 13" stroke="#7d070d" strokeWidth="1.2" fill="none" />
            <path d="M7 3 C10 9, 10 15, 6 20.5" stroke="#7d070d" strokeWidth="1.1" fill="none" />
            <path d="M17 3 C14 9, 14 15, 18 20.5" stroke="#7d070d" strokeWidth="1.1" fill="none" />
            <path d="M4.5 17.5 C9 15, 15 15, 19.5 17.5" stroke="#7d070d" strokeWidth="1.1" fill="none" />
          </svg>
        </div>
      </div>

      {/* Pinned 700svh Scroll-Scrubbed Circus Film Stage */}
      <div id="top" ref={wrapRef} className="ravel-film-wrap">
        <div className="ravel-stage">
          <canvas
            ref={canvasRef}
            id="film"
            role="img"
            aria-label="Una pelota roja de malabares traza un arco continuo sobre colinas crema, olas cobalto con diábolos y clavas, y dunas ámbar hasta revelar tres artistas en ritmo perfecto"
          />

          {/* s0: Opening Headline */}
          <div ref={s0Ref} id="s0" className="ravel-say">
            <div
              className="ravel-say-s0 absolute"
              style={{ left: "var(--pad)", top: "14%" }}
            >
              <h1
                className="ravel-h"
                style={{ fontSize: "clamp(48px, 7.2vw, 132px)" }}
              >
                <span className="ln">
                  <span>Todo empieza con</span>
                </span>
                <span className="ln">
                  <span>un lanzamiento.</span>
                </span>
              </h1>
              <p className="sub" style={{ marginTop: "0.9em", maxWidth: "24em" }}>
                <span className="ln">
                  <span>Malabares y artes circenses para entrenar tu mente y tus manos.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s1: Cobalt Beat — Diabolos & Clubs */}
          <div ref={s1Ref} id="s1" className="ravel-say">
            <div
              className="ravel-say-s1 absolute"
              style={{ left: "45%", top: "34%" }}
            >
              <h2 className="big" style={{ color: "var(--cobalt)" }}>
                <span className="ln">
                  <span>Cobalto.</span>
                </span>
              </h2>
              <p className="sub">
                <span className="ln">
                  <span>Inercia pura, giro libre y precisión milimétrica.</span>
                </span>
              </p>
              <div data-fade="">
                <a href="#disciplinas" className="more">
                  Ver diábolos y clavas
                </a>
              </div>
            </div>
          </div>

          {/* s2: Amber / Ochre Beat — Soft Beanbags & Flow */}
          <div ref={s2Ref} id="s2" className="ravel-say">
            <div
              className="ravel-say-s2 absolute"
              style={{ left: "var(--pad)", top: "13%" }}
            >
              <h2 className="big" style={{ color: "var(--ochre)" }}>
                <span className="ln">
                  <span>Ámbar.</span>
                </span>
              </h2>
              <p className="sub">
                <span className="ln">
                  <span>Peso exacto que cae suave en la palma y nunca rebota.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s3: Pullback Beat */}
          <div ref={s3Ref} id="s3" className="ravel-say">
            <div
              className="ravel-say-s3 absolute font-black tracking-[-0.05em] text-white"
              style={{
                left: "62%",
                top: "60%",
                fontSize: "clamp(34px, 4.6vw, 84px)",
                lineHeight: 0.9,
              }}
            >
              <span className="ln">
                <span>Mira.</span>
              </span>
            </div>
          </div>

          {/* s4: Final Reveal — Split Top Headline + Bottom CTA */}
          <div ref={s4Ref} id="s4" className="ravel-say">
            <h2
              className="ravel-say-s4-h2 ravel-h absolute flex items-center justify-between"
              style={{
                left: "var(--pad)",
                right: "calc(var(--pad) + 36px)",
                top: "11%",
                fontSize: "clamp(54px, 11vw, 200px)",
              }}
            >
              <span className="ln">
                <span>Un solo</span>
              </span>
              <span className="ln">
                <span>ritmo.</span>
              </span>
            </h2>

            <p
              className="ravel-say-s4-sub sub absolute"
              style={{ left: "var(--pad)", bottom: "36px", maxWidth: "14em" }}
            >
              <span className="ln">
                <span>Del primer lanzamiento de 3 pelotas al escenario.</span>
              </span>
            </p>

            <div
              data-fade=""
              className="ravel-say-s4-btn absolute"
              style={{ right: "calc(var(--pad) + 36px)", bottom: "32px" }}
            >
              <a href="#selector" className="btn">
                Elegir mi equipo
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
