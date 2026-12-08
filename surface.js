/* Draw the same two-parameter loss used by the gradient descent exercise. */
(() => {
  "use strict";

  // Add two smooth ridges to a shallow bowl. The analytic gradient below is
  // used by both the optimizer and the lighting on the mesh.
  const hills = [
    { x: 0.8, y: -1.02, width: 0.63, depth: 0.47, height: 2.22 },
    { x: -1.32, y: 0.31, width: 0.51, depth: 0.78, height: 1.52 },
  ];
  function bump(hill, x, y) {
    return (
      hill.height *
      Math.exp(
        -((x - hill.x) ** 2 / hill.width + (y - hill.y) ** 2 / hill.depth),
      )
    );
  }
  function lossAt(x, y) {
    let value = 0.12 + 0.11 * (x + 0.24) ** 2 + 0.13 * (y - 0.28) ** 2;
    for (const hill of hills) value += bump(hill, x, y);
    return value;
  }
  function lossGrad(x, y) {
    let dx = 0.22 * (x + 0.24);
    let dy = 0.26 * (y - 0.28);
    for (const hill of hills) {
      const height = bump(hill, x, y);
      dx -= (2 * height * (x - hill.x)) / hill.width;
      dy -= (2 * height * (y - hill.y)) / hill.depth;
    }
    return { x: dx, y: dy };
  }

  const resolution = 44;
  const side = resolution + 1;
  let mesh;
  function makeMesh() {
    const points = [];
    const faces = [];
    const step = 4 / resolution;
    for (let row = 0; row <= resolution; row++) {
      for (let column = 0; column <= resolution; column++) {
        const x = -2 + column * step;
        const y = -2 + row * step;
        points.push({ x, y, z: lossAt(x, y) });
        if (row === resolution || column === resolution) continue;
        const gradient = lossGrad(x + step / 2, y + step / 2);
        const normal = Math.hypot(gradient.x, gradient.y, 1);
        const light = (0.5 * gradient.x + 0.35 * gradient.y + 0.7) / normal;
        const height = Math.min(1, lossAt(x + step / 2, y + step / 2) / 2.7);
        const tint = Math.max(0, Math.min(1, height * 0.79 + light * 0.23));
        const band = row % 4 === 0 || column % 4 === 0 ? 1 : 0;
        const index = row * side + column;
        faces.push({
          index,
          x,
          y,
          fill: `rgb(${Math.round(32 + tint ** 1.5 * 137)},${Math.round(21 + tint ** 2 * 82)},${Math.round(62 + tint * 151)})`,
          stroke: `rgba(${Math.round(151 + 83 * tint)},${Math.round(109 + 102 * tint)},255,${0.52 + band * 0.08 + height * 0.25})`,
        });
      }
    }
    return { points, faces };
  }

  function drawLossSurface(canvas, options = {}) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const width = canvas.clientWidth,
      height = canvas.clientHeight;
    if (!ctx || width < 1 || height < 1) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const targetWidth = Math.round(width * dpr),
      targetHeight = Math.round(height * dpr);
    if (canvas.width !== targetWidth) canvas.width = targetWidth;
    if (canvas.height !== targetHeight) canvas.height = targetHeight;
    ctx.setTransform(targetWidth / width, 0, 0, targetHeight / height, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    mesh ||= makeMesh();
    const angle = ((options.angle ?? 32) * Math.PI) / 180;
    const cos = Math.cos(angle),
      sin = Math.sin(angle);
    const pitch = ((options.pitch ?? 27) * Math.PI) / 180;
    const tilt = Math.sin(pitch),
      rise = Math.cos(pitch);
    const floorZ = -0.13;
    const project = (x, y, z) => ({
      x: x * cos - y * sin,
      y: (x * sin + y * cos) * tilt - z * rise,
    });
    const points = mesh.points.map(({ x, y, z }) => project(x, y, z));
    const floor = [
      [-2, -2],
      [2, -2],
      [2, 2],
      [-2, 2],
    ].map(([x, y]) => project(x, y, floorZ));
    const bounds = [...points, ...floor];
    const minX = Math.min(...bounds.map((p) => p.x)),
      maxX = Math.max(...bounds.map((p) => p.x));
    const minY = Math.min(...bounds.map((p) => p.y)),
      maxY = Math.max(...bounds.map((p) => p.y));
    const padX = Math.min(25, width * 0.06),
      padY = Math.min(17, height * 0.07);
    const scale =
      (options.zoom ?? 1) *
      Math.min(
        (width - padX * 2) / (maxX - minX),
        (height - padY * 2) / (maxY - minY),
      );
    const cx = width / 2 - (scale * (maxX + minX)) / 2;
    const cy = height / 2 - (scale * (maxY + minY)) / 2;
    const place = (point) => ({
      x: cx + point.x * scale,
      y: cy + point.y * scale,
    });
    const at = (x, y, z) => place(project(x, y, z));
    const screen = points.map(place);
    function line(a, b) {
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
    }
    ctx.lineWidth = 0.65;
    ctx.strokeStyle = "rgba(163,135,210,0.28)";
    ctx.beginPath();
    for (let tick = -2; tick <= 2; tick += 0.5) {
      line(at(tick, -2, floorZ), at(tick, 2, floorZ));
      line(at(-2, tick, floorZ), at(2, tick, floorZ));
    }
    ctx.stroke();
    ctx.strokeStyle = "rgba(173,144,223,0.44)";
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    for (const x of [-2, 2]) {
      for (const y of [-2, 2]) line(at(x, y, floorZ), at(x, y, lossAt(x, y)));
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw the far edge first so peaks naturally hide the terrain behind them.
    const faces = mesh.faces
      .slice()
      .sort((a, b) => (a.x - b.x) * sin + (a.y - b.y) * cos);
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.min(0.94, Math.max(0.58, scale * 0.011));
    for (const { index, fill, stroke } of faces) {
      const a = screen[index],
        b = screen[index + 1];
      const c = screen[index + side + 1],
        d = screen[index + side];
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.lineTo(c.x, c.y);
      ctx.lineTo(d.x, d.y);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
    ctx.font = `${Math.max(9, Math.min(12, width / 45))}px monospace`;
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(201,188,221,0.85)";
    const xAxis = at(2, sin >= 0 && cos >= 0 ? 2 : -2, floorZ);
    const yAxis = at(cos >= 0 ? -2 : 2, 2, floorZ);
    ctx.textAlign = "left";
    ctx.fillText(
      "w₁",
      Math.min(width - 18, xAxis.x + 5),
      Math.min(height - 6, xAxis.y + 6),
    );
    ctx.textAlign = "right";
    ctx.fillText(
      "w₂",
      Math.max(18, yAxis.x - 5),
      Math.min(height - 6, yAxis.y + 6),
    );

    if (options.trail?.length > 1) {
      ctx.strokeStyle = "#f7d695";
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      options.trail.forEach(({ x, y }, i) => {
        const p = at(x, y, lossAt(x, y) + 0.015);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();
    }
    if (Number.isFinite(options.x) && Number.isFinite(options.y)) {
      const p = at(options.x, options.y, lossAt(options.x, options.y) + 0.025);
      ctx.fillStyle = "rgba(255,220,145,0.23)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff0b6";
      ctx.strokeStyle = "#4a3038";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }
  Object.assign(window, { drawLossSurface, lossAt, lossGrad });
})();
