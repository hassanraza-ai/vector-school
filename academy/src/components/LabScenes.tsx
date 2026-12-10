import { Canvas, useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { BufferGeometry, Color, Float32BufferAttribute, LineSegments, LineBasicMaterial, PlaneGeometry, Quaternion, Vector3 } from "three";
import { image, type filteredPatch } from "../lib/convolution";
import type { attend } from "../lib/attention";
import { examples, type EmbeddingId } from "../lib/embeddings";
import type { NetworkReading } from "../lib/forward-pass";
import { plotLimit, surfaces, type OptimizerStep, type SurfaceId } from "../lib/gradient-descent";

interface Props {
  surface: SurfaceId;
  steps: OptimizerStep[];
  angle: number;
  distance: number;
}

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

export function GradientScene({ surface, steps, angle, distance }: Props) {
  return (
    <div
      className="lab-scene"
      role="img"
      aria-label={`${surfaces[surface].label} loss surface with an optimizer trajectory. Higher positions indicate higher loss. Exact values appear in the step table.`}
    >
      <Canvas dpr={[1, 1.5]} frameloop="demand" camera={{ fov: 42 }}>
        <color attach="background" args={["#eef2e9"]} />
        <CameraPosition angle={angle} distance={distance} />
        <ambientLight intensity={1.75} />
        <directionalLight position={[1, 5, 3]} intensity={2.25} />
        <Surface surface={surface} />
        <Trajectory steps={steps} />
      </Canvas>
    </div>
  );
}

type NetworkProps = Pick<Props, "angle" | "distance"> & { reading: NetworkReading };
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

export function NetworkScene({ reading, angle, distance }: NetworkProps) {
  const values = [reading.x1, reading.x2, reading.h1, reading.h2, reading.score];
  return (
    <div className="lab-scene" role="img" aria-label="Three-layer network. Inputs connect through two hidden units to the score. Exact operations and values follow in the table.">
      <Canvas dpr={[1, 1.5]} frameloop="demand" camera={{ fov: 42 }}>
        <color attach="background" args={["#eef2e9"]} />
        <CameraPosition angle={angle} distance={distance} />
        <ambientLight intensity={1.75} />
        <directionalLight position={[1, 5, 3]} intensity={2.25} />
        <NetworkWires useSecond={reading.useSecond} />
        {nodePositions.map((position, index) => (index !== 3 || reading.useSecond) && (
          <mesh key={index} position={[...position]}>
            <sphereGeometry args={[0.17 + Math.min(8, Math.abs(values[index])) * 0.025, 16, 12]} />
            <meshStandardMaterial color={index === 4 ? "#cf8d25" : index >= 2 ? "#a95b38" : "#327056"} />
          </mesh>
        ))}
      </Canvas>
    </div>
  );
}

type ConvolutionProps = Pick<Props, "angle" | "distance"> & { terms: ReturnType<typeof filteredPatch>["terms"] };

export function ConvolutionScene({ terms, angle, distance }: ConvolutionProps) {
  return (
    <div className="lab-scene" role="img" aria-label="A raised two-by-two filter aligns with the image cells beneath it. The next table lists the pixels, weights, and products.">
      <Canvas dpr={[1, 1.5]} frameloop="demand" camera={{ fov: 42 }}>
        <color attach="background" args={["#eef2e9"]} />
        <CameraPosition angle={angle} distance={distance} />
        <ambientLight intensity={1.75} />
        <directionalLight position={[1, 5, 3]} intensity={2.25} />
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
      </Canvas>
    </div>
  );
}

type EmbeddingProps = Pick<Props, "angle" | "distance"> & { selected: EmbeddingId };

export function EmbeddingScene({ selected, angle, distance }: EmbeddingProps) {
  const plotted = new Map<string, { position: [number, number, number]; selected: boolean }>();
  for (const example of examples) {
    const [x, y, z] = example.vector;
    const coordinate = `${x},${y},${z}`;
    const position: [number, number, number] = [x - 1.5, z, 1.5 - y];
    plotted.set(coordinate, { position, selected: example.id === selected || Boolean(plotted.get(coordinate)?.selected) });
  }
  return (
    <div className="lab-scene" role="img" aria-label="Three-dimensional projection of four-dimensional vectors. Overlapping points are grouped. The distance table uses all four dimensions.">
      <Canvas dpr={[1, 1.5]} frameloop="demand" camera={{ fov: 42 }}>
        <color attach="background" args={["#eef2e9"]} />
        <CameraPosition angle={angle} distance={distance} />
        <ambientLight intensity={1.75} />
        <directionalLight position={[1, 5, 3]} intensity={2.25} />
        <gridHelper args={[4, 8, "#758878", "#bbcbbc"]} position={[0, -0.2, 0]} />
        {[...plotted.entries()].map(([key, item]) => (
          <mesh key={key} position={item.position}>
            <sphereGeometry args={[item.selected ? 0.24 : 0.15, 16, 12]} />
            <meshStandardMaterial color={item.selected ? "#dc9b2c" : "#327056"} />
          </mesh>
        ))}
      </Canvas>
    </div>
  );
}

type AttentionProps = Pick<Props, "angle" | "distance"> & { weights: ReturnType<typeof attend> };

export function AttentionScene({ weights, angle, distance }: AttentionProps) {
  return (
    <div className="lab-scene" role="img" aria-label="Four bars show attention weights for river, money, bank, and loan in that order. The accompanying table gives the exact numbers.">
      <Canvas dpr={[1, 1.5]} frameloop="demand" camera={{ fov: 42 }}>
        <color attach="background" args={["#eef2e9"]} />
        <CameraPosition angle={angle} distance={distance} />
        <ambientLight intensity={1.75} />
        <directionalLight position={[1, 5, 3]} intensity={2.25} />
        <mesh position={[0, 0.45, 2.3]}>
          <sphereGeometry args={[0.2, 16, 10]} />
          <meshStandardMaterial color="#b17316" />
        </mesh>
        {weights.map((token, index) => {
          const x = (index - 1.5) * 1.05;
          const height = token.weight * 2.4 + 0.08;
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
              {!token.masked && (
                <mesh position={start.lerp(end, 0.5)} quaternion={rotation}>
                  <cylinderGeometry args={[radius, radius, delta.length(), 8]} />
                  <meshStandardMaterial color="#a07331" />
                </mesh>
              )}
            </group>
          );
        })}
      </Canvas>
    </div>
  );
}
