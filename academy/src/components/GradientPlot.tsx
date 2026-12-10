import { useEffect, useRef } from "react";
import { plotLimit, surfaces, type OptimizerStep, type SurfaceId } from "../lib/gradient-descent";

interface Props {
  surface: SurfaceId;
  steps: OptimizerStep[];
}

const size = 320;
const inset = 32;
const plotSize = size - inset * 2;
const resolution = 64;
const coordinate = (value: number) => inset + (value + plotLimit) / (2 * plotLimit) * plotSize;

export default function GradientPlot({ surface, steps }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const latest = steps[steps.length - 1];

  useEffect(() => {
    const node = canvas.current;
    const ctx = node?.getContext("2d");
    if (!node || !ctx) return;

    const css = getComputedStyle(node);
    ctx.clearRect(0, 0, size, size);
    const cell = plotSize / resolution;
    for (let row = 0; row < resolution; row++) {
      const y = plotLimit - (row + 0.5) / resolution * 2 * plotLimit;
      for (let col = 0; col < resolution; col++) {
        const x = -plotLimit + (col + 0.5) / resolution * 2 * plotLimit;
        const loss = surfaces[surface].loss({ x, y });
        const lightness = 93 - Math.min(55, Math.log1p(loss) * 14);
        ctx.fillStyle = `hsl(154 30% ${lightness}%)`;
        ctx.fillRect(inset + col * cell, inset + row * cell, cell, cell);
      }
    }

    ctx.strokeStyle = css.getPropertyValue("--muted");
    ctx.strokeRect(inset, inset, plotSize, plotSize);
    ctx.fillStyle = css.color;
    ctx.font = "13px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("Parameter x", size / 2, size - 6);
    ctx.fillText("−2.5", inset, size - 15);
    ctx.fillText("0", size / 2, size - 15);
    ctx.fillText("2.5", size - inset, size - 15);
    ctx.save();
    ctx.translate(13, size / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("Parameter y", 0, 0);
    ctx.restore();
    ctx.textAlign = "right";
    ctx.fillText("2.5", inset - 5, inset + 4);
    ctx.fillText("0", inset - 5, size / 2);
    ctx.fillText("−2.5", inset - 5, size - inset);

    ctx.save();
    ctx.beginPath();
    ctx.rect(inset, inset, plotSize, plotSize);
    ctx.clip();
    const visibleX = (x: number) => Math.max(-size, Math.min(size * 2, coordinate(x)));
    const visibleY = (y: number) => Math.max(-size, Math.min(size * 2, coordinate(-y)));
    ctx.beginPath();
    ctx.moveTo(visibleX(steps[0].x), visibleY(steps[0].y));
    for (const point of steps.slice(1)) ctx.lineTo(visibleX(point.x), visibleY(point.y));
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#40200d";
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(visibleX(latest.x), visibleY(latest.y), 6, 0, Math.PI * 2);
    ctx.fillStyle = "#ffbd61";
    ctx.strokeStyle = "#40200d";
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }, [surface, steps, latest]);

  return (
    <figure className="lab-figure">
      <canvas
        ref={canvas}
        width={size}
        height={size}
        role="img"
        aria-label={`${surfaces[surface].label} loss map. Lighter areas show lower loss. The marker shows the current parameters.`}
      />
      <figcaption>
        Lighter areas have lower loss. The line follows your updates. The table includes steps beyond the plot.
      </figcaption>
    </figure>
  );
}
