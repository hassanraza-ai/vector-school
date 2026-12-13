import { assign, decompose, images, project, samples, updateBelief, type Point } from "../lib/preview-models";
import { backpropStep } from "../lib/backpropagation";
import type { PreviewId } from "./PreviewViewport";
import { Html } from "@react-three/drei/web/Html.js";
import { createRoot, extend, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { labQuality, type LabSceneOptions } from "./LabViewport";
import SceneBoundary, { UnavailableScene } from "./SceneBoundary";
import {
  AmbientLight, BoxGeometry, BufferGeometry, Color, CylinderGeometry, DirectionalLight, Float32BufferAttribute,
  GridHelper, Group, LineBasicMaterial, LineSegments, Mesh, MeshStandardMaterial, PlaneGeometry, Quaternion, SphereGeometry, Vector3,
} from "three";
import { image, type filteredPatch } from "../lib/convolution";
import type { attend } from "../lib/attention";
import { examples, type EmbeddingId } from "../lib/embeddings";
import type { NetworkReading } from "../lib/forward-pass";
import { plotLimit, surfaces, type OptimizerStep, type SurfaceId } from "../lib/gradient-descent";

extend({ AmbientLight, BoxGeometry, Color, CylinderGeometry, DirectionalLight, GridHelper, Group, Mesh, MeshStandardMaterial, SphereGeometry });

type Props = LabSceneOptions & { surface: SurfaceId; steps: OptimizerStep[] };

const height = (loss: number) => Math.log1p(loss) * 0.55;
const plotted = ({ x, y }: { x: number; y: number }) => Math.abs(x) <= plotLimit && Math.abs(y) <= plotLimit;

function CameraPosition({ angle, distance }: Pick<Props, "angle" | "distance">) {
  const camera = useThree(state => state.camera);
  const invalidate = useThree(state => state.invalidate);

  useEffect(() => {
    const radians = angle * Math.PI / 180;
    camera.position.set(distance * Math.cos(radians), distance * 0.62, distance * Math.sin(radians));
    camera.lookAt(0, 0.45, 0);
    invalidate();
  }, [angle, distance, camera, invalidate]);

  return null;
}

function ContextListener({ onUnavailable }: Pick<LabSceneOptions, "onUnavailable">) {
  const canvas = useThree(state => state.gl.domElement);
  useEffect(() => {
    const loseContext = () => onUnavailable("context-lost");
    canvas.addEventListener("webglcontextlost", loseContext);
    return () => canvas.removeEventListener("webglcontextlost", loseContext);
  }, [canvas, onUnavailable]);
  return null;
}

function SceneCanvas({ children, angle, distance, quality, onUnavailable }: LabSceneOptions & { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const root = useRef<ReturnType<typeof createRoot<HTMLCanvasElement>>>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!container.current || !canvas.current) return;
    const element = container.current;
    const renderer = createRoot(canvas.current);
    root.current = renderer;
    const resize = () => {
      const { clientWidth: width, clientHeight: height } = element;
      setSize(previous => previous.width === width && previous.height === height ? previous : { width, height });
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    return () => {
      observer.disconnect();
      root.current = null;
      renderer.unmount();
    };
  }, []);

  useEffect(() => {
    const renderer = root.current;
    if (!renderer || !size.width || !size.height) return;
    let active = true;
    renderer.configure({ size: { ...size, top: 0, left: 0 }, dpr: [1, labQuality[quality]], frameloop: "demand", camera: { fov: 42 } })
      .then(() => {
        if (!active) return;
        renderer.render(
          <SceneBoundary fallback={<UnavailableScene unavailable={onUnavailable} />}>
            <ContextListener onUnavailable={onUnavailable} />
            <color attach="background" args={["#eef2e9"]} />
            <CameraPosition angle={angle} distance={distance} />
            <ambientLight intensity={1.75} />
            <directionalLight position={[1, 5, 3]} intensity={2.25} />
            {children}
          </SceneBoundary>,
        );
      })
      .catch(() => { if (active) onUnavailable(); });
    return () => { active = false; };
  }, [size, quality, angle, distance, onUnavailable, children]);

  return (
    <div ref={container} className="lab-canvas">
      <canvas ref={canvas} width={1} height={1} />
    </div>
  );
}

function Surface({ surface }: Pick<Props, "surface">) {
  const geometry = useMemo(() => {
    const plane = new PlaneGeometry(plotLimit * 2, plotLimit * 2, 32, 32);
    const positions = plane.attributes.position;
    const colors: number[] = [];
    const light = new Color("#d6e9d8");
    const dark = new Color("#327056");
    const color = new Color();

    for (let index = 0; index < positions.count; index++) {
      const x = positions.getX(index);
      const y = positions.getY(index);
      const value = height(surfaces[surface].loss({ x, y }));
      positions.setXYZ(index, x, value, -y);
      color.copy(light).lerp(dark, Math.min(1, value / 1.8));
      colors.push(color.r, color.g, color.b);
    }
    plane.setAttribute("color", new Float32BufferAttribute(colors, 3));
    plane.computeVertexNormals();
    return plane;
  }, [surface]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial vertexColors roughness={0.9} />
    </mesh>
  );
}

function Trajectory({ steps }: Pick<Props, "steps">) {
  const line = useMemo(() => {
    const positions: Vector3[] = [];
    for (let index = 1; index < steps.length; index++) {
      const pair = [steps[index - 1], steps[index]];
      if (pair.every(plotted)) {
        positions.push(...pair.map(step => new Vector3(step.x, height(step.loss) + 0.045, -step.y)));
      }
    }
    const geometry = new BufferGeometry().setFromPoints(positions);
    return new LineSegments(geometry, new LineBasicMaterial({ color: "#47230e" }));
  }, [steps]);

  useEffect(() => () => {
    line.geometry.dispose();
    line.material.dispose();
  }, [line]);

  const current = steps[steps.length - 1];
  return (
    <>
      <primitive object={line} />
      {plotted(current) && (
        <mesh position={[current.x, height(current.loss) + 0.075, -current.y]}>
          <sphereGeometry args={[0.11, 12, 12]} />
          <meshStandardMaterial color="#ffc267" />
        </mesh>
      )}
    </>
  );
}

export function GradientScene({ surface, steps, ...options }: Props) {
  return (
    <div
      className="lab-scene"
      role="img"
      aria-label={`${surfaces[surface].label} loss surface with an optimizer trajectory. Higher positions indicate higher loss. Exact values appear in the step table.`}
    >
      <SceneCanvas {...options}>
        <Surface surface={surface} />
        <Trajectory steps={steps} />
      </SceneCanvas>
    </div>
  );
}

type NetworkProps = LabSceneOptions & { reading: NetworkReading };
const nodePositions = [
  [-2, 0.5, -1],
  [-2, 0.5, 1],
  [0, 0.8, -1],
  [0, 0.8, 1],
  [2, 0.5, 0],
] as const;

function NetworkWires({ useSecond }: { useSecond: boolean }) {
  const line = useMemo(() => {
    const pairs = [[0, 2], [1, 2], [2, 4]];
    if (useSecond) pairs.push([0, 3], [1, 3], [3, 4]);
    const positions = pairs.flatMap(pair => pair.map(index => {
      const [x, y, z] = nodePositions[index];
      return new Vector3(x, y, z);
    }));
    return new LineSegments(new BufferGeometry().setFromPoints(positions), new LineBasicMaterial({ color: "#173f2e" }));
  }, [useSecond]);

  useEffect(() => () => {
    line.geometry.dispose();
    line.material.dispose();
  }, [line]);

  return <primitive object={line} />;
}

export function NetworkScene({ reading, ...options }: NetworkProps) {
  const values = [reading.x1, reading.x2, reading.h1, reading.h2, reading.score];
  return (
    <div className="lab-scene" role="img" aria-label="Three-layer network. Inputs connect through two hidden units to the score. Exact operations and values follow in the table.">
      <SceneCanvas {...options}>
        <NetworkWires useSecond={reading.useSecond} />
        {nodePositions.map((position, index) => (index !== 3 || reading.useSecond) && (
          <mesh key={index} position={[...position]}>
            <sphereGeometry args={[0.17 + Math.min(8, Math.abs(values[index])) * 0.025, 16, 12]} />
            <meshStandardMaterial color={index === 4 ? "#cf8d25" : index >= 2 ? "#a95b38" : "#327056"} />
          </mesh>
        ))}
      </SceneCanvas>
    </div>
  );
}

type ConvolutionProps = LabSceneOptions & { terms: ReturnType<typeof filteredPatch>["terms"] };

export function ConvolutionScene({ terms, ...options }: ConvolutionProps) {
  return (
    <div className="lab-scene" role="img" aria-label="A raised two-by-two filter aligns with the image cells beneath it. The next table lists the pixels, weights, and products.">
      <SceneCanvas {...options}>
        {image.flatMap((pixels, row) => pixels.map((pixel, column) => (
          <mesh key={`${row},${column}`} position={[column - 1.5, 0, row - 1.5]}>
            <boxGeometry args={[0.88, 0.1, 0.88]} />
            <meshStandardMaterial color={pixel ? "#dbe6dc" : "#3a594a"} />
          </mesh>
        )))}
        {terms.map(({ row, column, weight }) => (
          <mesh key={`${row},${column}`} position={[column - 1.5, 0.75, row - 1.5]}>
            <boxGeometry args={[0.75, 0.22, 0.75]} />
            <meshStandardMaterial color={weight > 0 ? "#e5a83f" : "#865533"} />
          </mesh>
        ))}
      </SceneCanvas>
    </div>
  );
}

type EmbeddingProps = LabSceneOptions & { selected: EmbeddingId };

export function EmbeddingScene({ selected, ...options }: EmbeddingProps) {
  const plotted = new Map<string, { position: [number, number, number]; selected: boolean }>();
  for (const example of examples) {
    const [x, y, z] = example.vector;
    const coordinate = `${x},${y},${z}`;
    const position: [number, number, number] = [x - 1.5, z, 1.5 - y];
    plotted.set(coordinate, { position, selected: example.id === selected || Boolean(plotted.get(coordinate)?.selected) });
  }
  return (
    <div className="lab-scene" role="img" aria-label="Three-dimensional projection of four-dimensional vectors. Overlapping points are grouped. The distance table uses all four dimensions.">
      <SceneCanvas {...options}>
        <gridHelper args={[4, 8, "#758878", "#bbcbbc"]} position={[0, -0.2, 0]} />
        {[...plotted.entries()].map(([key, item]) => (
          <mesh key={key} position={item.position}>
            <sphereGeometry args={[item.selected ? 0.24 : 0.15, 16, 12]} />
            <meshStandardMaterial color={item.selected ? "#dc9b2c" : "#327056"} />
          </mesh>
        ))}
      </SceneCanvas>
    </div>
  );
}

type AttentionProps = LabSceneOptions & { weights: ReturnType<typeof attend> };

export function AttentionScene({ weights, ...options }: AttentionProps) {
  return (
    <div className="lab-scene" role="img" aria-label="Labeled bars show attention weights for river, money, bank, and loan. The accompanying table gives the exact numbers.">
      <SceneCanvas {...options}>
        <mesh position={[0, 0.45, 2.3]}>
          <sphereGeometry args={[0.2, 16, 10]} />
          <meshStandardMaterial color="#b17316" />
        </mesh>
        {weights.map((token, index) => {
          const x = (index - 1.5) * 1.05;
          const height = token.weight * 2.4 + 0.08;
          // Stagger labels for adjacent short bars and keep tall labels close to their bars.
          const labelGap = index % 2 === 0 ? 0.16 : Math.max(0.16, 0.8 - 0.35 * height);
          const start = new Vector3(0, 0.45, 2.3);
          const end = new Vector3(x, height, -0.6);
          const delta = end.clone().sub(start);
          const rotation = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), delta.clone().normalize());
          const radius = 0.018 + token.weight * 0.14;
          return (
            <group key={token.label}>
              <mesh position={[x, height / 2, -0.6]}>
                <boxGeometry args={[0.62, height, 0.68]} />
                <meshStandardMaterial color={token.masked ? "#6e7773" : "#327056"} />
              </mesh>
              <mesh position={[x, height + labelGap / 2, -0.6]}>
                <cylinderGeometry args={[0.009, 0.009, labelGap, 6]} />
                <meshStandardMaterial color="#173f2e" />
              </mesh>
              <Html center position={[x, height + labelGap, -0.6]} zIndexRange={[4, 0]} wrapperClass="lab-token-overlay">
                <span className="lab-token-label" aria-hidden="true">{token.label}</span>
              </Html>
              {!token.masked && (
                <mesh position={start.lerp(end, 0.5)} quaternion={rotation}>
                  <cylinderGeometry args={[radius, radius, delta.length(), 8]} />
                  <meshStandardMaterial color="#a07331" />
                </mesh>
              )}
            </group>
          );
        })}
      </SceneCanvas>
    </div>
  );
}

// Data coordinates use z for height. Three.js uses y for height.
const world = ([x, y, z]: Point): Point => [x, z, -y];
const green = "#236852";
const gold = "#e3a330";
const rust = "#994931";

function Marker({ at, color = green, cube = false, size = 0.14 }: { at: Point; color?: string; cube?: boolean; size?: number }) {
  return <mesh position={at}>
    {cube ? <boxGeometry args={[size * 2, size * 2, size * 2]} /> : <sphereGeometry args={[size, 16, 12]} />}
    <meshStandardMaterial color={color} />
  </mesh>;
}

function Rod({ from, to, color = green, radius = 0.028 }: { from: Point; to: Point; color?: string; radius?: number }) {
  const start = new Vector3(...from);
  const end = new Vector3(...to);
  const delta = end.clone().sub(start);
  if (delta.length() < 1e-6) return null;
  const rotation = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), delta.clone().normalize());
  return <mesh position={start.lerp(end, 0.5)} quaternion={rotation}>
    <cylinderGeometry args={[radius, radius, delta.length(), 8]} />
    <meshStandardMaterial color={color} />
  </mesh>;
}

function Tag({ at, children }: { at: Point; children: ReactNode }) {
  return <Html center position={at} zIndexRange={[4, 0]} wrapperClass="lab-token-overlay">
    <span className="lab-token-label" aria-hidden="true">{children}</span>
  </Html>;
}

function Column({ x, z, height, label, color }: { x: number; z: number; height: number; label: string; color: string }) {
  return <>
    <mesh position={[x, height / 2, z]}>
      <boxGeometry args={[0.64, Math.max(height, 0.002), 0.64]} />
      <meshStandardMaterial color={color} />
    </mesh>
    <Tag at={[x, height + 0.28, z]}>{label}</Tag>
  </>;
}

type PreviewProps = { id: PreviewId; settings: Record<string, string> };

function PreviewGeometry({ id, settings }: PreviewProps) {
  const value = Number(settings.value);
  switch (id) {
    case "tensor-explorer": {
      const { image, row, column } = settings;
      return <>
        {images.flatMap((grid, i) => grid.flatMap((line, r) => line.map((pixel, c) => {
          const match = r === Number(row) && c === Number(column);
          const selected = match && i === Number(image);
          const y = i * 1.65 - 0.45 + (selected ? 0.15 : 0);
          return <mesh key={`${i}-${r}-${c}`} position={[c - 1.5, y, r - 1]}>
            <boxGeometry args={[0.88, selected ? 0.35 : 0.09, 0.88]} />
            <meshStandardMaterial color={selected ? gold : match ? rust : green} transparent={!match} opacity={match ? 1 : 0.22 + pixel * 0.04} />
            {match && <Tag at={[0, 0.35, 0]}>I{i} · {pixel}</Tag>}
          </mesh>;
        })))}
        <Rod from={[Number(column) - 1.5, -0.45, Number(row) - 1]} to={[Number(column) - 1.5, 1.35, Number(row) - 1]} radius={0.06} color={gold} />
      </>;
    }
    case "backpropagation": {
      const d = backpropStep(Number(settings.weight), Number(settings.rate));
      const error: Point = [-1.8, 0.6, 0];
      const activation: Point = [-0.35, 1.15, -1];
      const hidden: Point = [1.35, 1.5, -1];
      const output: Point = [0.4, 0.4, 1.45];
      return <>
        <Rod from={error} to={activation} />
        <Rod from={activation} to={hidden} color={d.hiddenGradient ? green : rust} />
        <Rod from={error} to={output} color={d.outputGradient ? green : rust} />
        {[error, activation, hidden, output].map((at, i) => <group key={i}>
          <Marker at={at} color={i ? green : gold} />
          <Tag at={[at[0], at[1] + 0.35, at[2]]}>{["Error", "∂L/∂h", "∂L/∂w", "∂L/∂v"][i]} {[d.prediction - 4, d.gradientAtActivation, d.hiddenGradient, d.outputGradient][i]}</Tag>
        </group>)}
        <Column x={0.7} z={0} label="Before" height={d.loss / 5} color={rust} />
        <Column x={1.95} z={0} label="After" height={d.nextLoss / 5} color={gold} />
      </>;
    }
    case "decision-boundary-practice":
      return <>
        <gridHelper args={[4, 8, green, "#98af9e"]} />
        {samples.map(({ id, x, y, label }) => {
          const z = settings.height === "lifted" ? x * y : 0;
          return <group key={id}>
            <Rod from={world([x, y, 0])} to={world([x, y, z])} />
            <Marker at={world([x, y, z])} cube={label === "Differ"} color={label === "Differ" ? rust : green} />
            <Tag at={world([x, y, z + (z < 0 ? -0.35 : 0.35)])}>{id} · {z}</Tag>
          </group>;
        })}
      </>;
    case "pca-playground": {
      const { axis, points } = project(value);
      return <>
        <gridHelper args={[4, 4, "#678872", "#bccdbf"]} />
        <Rod from={world([-2.3 * axis[0], -2.3 * axis[1], 0])} to={world([2.3 * axis[0], 2.3 * axis[1], 0])} color={gold} radius={0.05} />
        <Tag at={[2.35, 0, 0]}>x</Tag><Tag at={[0, 0, -2.35]}>y</Tag>
        {points.map(({ point, projected }, i) => <group key={i}>
          <Marker at={world(point)} />
          <Rod from={world(point)} to={world(projected)} />
          <Marker cube at={world(projected)} size={0.1} color={rust} />
        </group>)}
      </>;
    }
    case "bias-variance": {
      const { predictions, truth } = decompose(value);
      return <>
        <gridHelper args={[4, 4]} />
        {predictions.map((p, i) => <group key={i}>
          <Column x={(i - 1) * 1.4} z={0.85} height={p / 4} label={`S${i + 1} · ${p}`} color={green} />
          <Column x={(i - 1) * 1.4} z={-0.85} height={truth / 4} label={String(truth)} color={gold} />
        </group>)}
      </>;
    }
    case "bayesian-updating": {
      const d = updateBelief(value);
      return <>
        <gridHelper args={[4, 4]} />
        {[d.faulty, d.working, d.hits, d.falseAlarms].map((n, i) =>
          <Column key={i} x={i % 2 ? 1 : -1} z={i < 2 ? 1 : -1} height={Math.sqrt(n) / 15}
            label={`${i % 2 ? "OK" : "Fault"} · ${n}`} color={i < 2 ? green : gold} />)}
      </>;
    }
    case "clustering": {
      const { centers, query, nearest } = assign(value);
      const place = ([x, y, z]: Point) => world([(x - 1.5) * 0.8, (y - 1) * 0.8, (z - 1.6) * 0.8]);
      return <>
        <Marker at={place(query)} color={gold} />
        <Tag at={place([query[0], query[1], query[2] + 0.45])}>Q</Tag>
        {centers.map((center, i) => {
          const label = i ? "B" : "A";
          return <group key={label}>
            <Marker at={place(center)} cube />
            <Tag at={place([center[0], center[1], center[2] + 0.45])}>{label}</Tag>
            <Rod from={place(query)} to={place(center)} radius={nearest === label ? 0.065 : 0.015} color={nearest === label ? green : rust} />
          </group>;
        })}
      </>;
    }
  }
}

export function PreviewScene({ id, settings, guide, ...options }: PreviewProps & LabSceneOptions & { guide: string }) {
  return <div className="lab-scene" role="img" aria-label={guide}>
    <SceneCanvas {...options}>
      <PreviewGeometry id={id} settings={settings} />
    </SceneCanvas>
  </div>;
}
