import { Canvas, useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { BufferGeometry, Color, Float32BufferAttribute, LineSegments, LineBasicMaterial, PlaneGeometry, Vector3 } from "three";
import { plotLimit, surfaces, type OptimizerStep, type SurfaceId } from "../lib/gradient-descent";
import { UnavailableScene } from "./SceneBoundary";

interface Props {
  surface: SurfaceId;
  steps: OptimizerStep[];
  angle: number;
  distance: number;
  unavailable: () => void;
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

export default function GradientScene({ surface, steps, angle, distance, unavailable }: Props) {
  return (
    <div
      className="gradient-scene"
      role="img"
      aria-label={`${surfaces[surface].label} loss surface with an optimizer trajectory. Higher positions indicate higher loss. Exact values appear in the step table.`}
    >
      <Canvas dpr={[1, 1.5]} frameloop="demand" camera={{ fov: 42 }} fallback={<UnavailableScene unavailable={unavailable} />}>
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
