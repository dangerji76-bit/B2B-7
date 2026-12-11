import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
type Point = [number, number, number];
const nodes: { label: string; position: Point; region?: boolean }[] = [
  { label: "INDIA · ENGINEERING", position: [-1.7, 0.3, 0], region: true },
  { label: "USA · WORKPLACE", position: [1.3, 1, 0], region: true },
  { label: "Office network", position: [-0.5, 2, 0] },
  { label: "Business printers", position: [2.8, -0.7, 0] },
  { label: "Commercial cameras", position: [0.3, -1.5, 0] },
  { label: "India workplace", position: [-2.8, -1.5, 0] },
];
const edges = [
  [0, 1],
  [0, 2],
  [1, 2],
  [1, 3],
  [1, 4],
  [0, 4],
  [0, 5],
];
function Diagram({ region, onReady }: { region: string; onReady: () => void }) {
  const group = useRef<THREE.Group>(null);
  const ready = useRef(false);
  const [colors, setColors] = useState({
    blue: "#0284c7",
    teal: "#0d9488",
    line: "#90acbe",
    paper: "#f8fafc",
    ink: "#0f172a",
  });
  const reduced = useRef(false);
  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(document.documentElement);
    setColors({
      blue: css.getPropertyValue("--scene-blue").trim(),
      teal: css.getPropertyValue("--scene-teal").trim(),
      line: css.getPropertyValue("--scene-line").trim(),
      paper: css.getPropertyValue("--scene-paper").trim(),
      ink: css.getPropertyValue("--scene-ink").trim(),
    });
  }, []);
  useFrame((state, dt) => {
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
    if (!group.current || reduced.current) return;
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      state.pointer.x * 0.12,
      3,
      Math.min(dt, 0.05),
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -state.pointer.y * 0.07,
      3,
      Math.min(dt, 0.05),
    );
  });
  return (
    <group ref={group}>
      <gridHelper
        args={[15, 30, colors.line, colors.line]}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, -0.8]}
        material-transparent
        material-opacity={0.2}
      />
      {edges.map(([a, b], i) => {
        const first = nodes[a ?? 0],
          second = nodes[b ?? 0];
        if (!first || !second) return null;
        return (
          <Line
            key={i}
            points={[first.position, second.position]}
            color={i === 0 ? colors.blue : colors.line}
            lineWidth={i === 0 ? 2 : 1}
            dashed={i === 0}
            dashSize={0.15}
            gapSize={0.09}
          />
        );
      })}
      {nodes.map((n, i) => (
        <group key={n.label} position={n.position}>
          <mesh rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[n.region ? 0.55 : 0.28, n.region ? 0.55 : 0.28, 0.2]} />
            <meshStandardMaterial
              color={n.region ? (i === 0 ? colors.blue : colors.teal) : colors.paper}
              metalness={0.15}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 0, 0.16]} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.12, 0.12, 0.1]} />
            <meshBasicMaterial color={colors.paper} />
          </mesh>
          {n.region &&
            ((region === "India" && i === 0) || (region === "United States" && i === 1)) && (
              <mesh rotation={[0, 0, Math.PI / 4]} position={[0, 0, -0.08]}>
                <ringGeometry args={[0.47, 0.49, 4]} />
                <meshBasicMaterial
                  color={i === 0 ? colors.blue : colors.teal}
                  side={THREE.DoubleSide}
                />
              </mesh>
            )}
        </group>
      ))}
    </group>
  );
}
export default function Topology({ region }: { region: string }) {
  const [ready, setReady] = useState(false);
  return (
    <div
      className="scene-container h-full w-full"
      data-scene-ready={ready ? "true" : undefined}
      aria-label="India engineering connected to US and India workplace networks, printers, and cameras"
    >
      <Canvas
        camera={{ position: [0, 0, 10], fov: 43 }}
        dpr={[1, 1.4]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.8} />
        <directionalLight position={[2, 4, 5]} intensity={3} />
        <Diagram region={region} onReady={() => setReady(true)} />
      </Canvas>
      <div className="scene-labels" aria-hidden="true">
        {nodes.map((n, i) => (
          <span
            key={n.label}
            className={`scene-label scene-label-${i} topology-label ${n.region ? "region" : ""}`}
          >
            {n.label}
          </span>
        ))}
      </div>
    </div>
  );
}
