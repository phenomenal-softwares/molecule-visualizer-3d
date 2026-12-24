import { useMemo, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { FiGrid, FiCircle, FiGitCommit } from "react-icons/fi";
import Atom from "./Atom";
import Bond from "./Bond";
import "./viewer.css";

const CPK_COLORS = {
  1: "#f1f6f8", 2: "#aab6bd", 3: "#b876e5", 4: "#57d49b",
  5: "#f3a2a2", 6: "#91a8b5", 7: "#6686ef", 8: "#f36f70",
  9: "#a6d968", 10: "#8fcbd8", 11: "#b876e5", 12: "#57d49b",
  13: "#c9a5a5", 14: "#d8b69d", 15: "#ed995e", 16: "#e5d75b",
  17: "#71cd72", 18: "#b9dcdf", 19: "#b876e5", 20: "#57d49b",
};

const RENDER_MODES = ["ballstick", "spacefill", "wireframe"];
const EMPTY_ATOMS = [];
const EMPTY_BONDS = [];
const MODE_LABEL = {
  ballstick: "Ball & Stick Mode",
  spacefill: "Space-Filling Mode",
  wireframe: "Wireframe Mode",
};

export default function MoleculeCanvas({ molecule }) {
  const [modeIndex, setModeIndex] = useState(0);
  const renderMode = RENDER_MODES[modeIndex];

  const [toast, setToast] = useState("");

  const toggleMode = () => {
    const next = (modeIndex + 1) % RENDER_MODES.length;
    setModeIndex(next);
    setToast(MODE_LABEL[RENDER_MODES[next]]);
  };

  // auto-hide toast
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 1500);
    return () => clearTimeout(t);
  }, [toast]);

  const atoms = molecule?.atoms ?? EMPTY_ATOMS;
  const bonds = molecule?.bonds ?? EMPTY_BONDS;
  const positions = molecule?.positions;

  const atomPositions = useMemo(() => atoms.map((atom, i) => [
    positions?.x[i],
    positions?.y[i],
    positions?.z[i],
  ]), [atoms, positions]);
  const atomIndexById = useMemo(
    () => new Map(atoms.map((atom, index) => [atom.id, index])),
    [atoms],
  );

  if (!molecule?.atoms || !positions) return null;

  return (
    <div className="viewer-wrapper">
      {toast && <div className="viewer-toast">{toast}</div>}

      <button
        className="mode-toggle-btn"
        type="button"
        onClick={toggleMode}
        aria-label={`Change rendering mode. Current mode: ${MODE_LABEL[renderMode]}`}
        title={MODE_LABEL[renderMode]}
      >
        {renderMode === "ballstick" && <FiGrid size={22} />}
        {renderMode === "spacefill" && <FiCircle size={22} />}
        {renderMode === "wireframe" && <FiGitCommit size={22} />}
      </button>

      <Canvas
        className="molecule-canvas"
        dpr={[1, 1.5]}
        frameloop="demand"
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{ antialias: false, powerPreference: "low-power" }}
      >
        <ambientLight intensity={0.55} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <directionalLight position={[-8, -5, 6]} intensity={0.8} />

        {atoms.map((atom, i) => (
          <Atom
            key={atom.id ?? i}
            position={atomPositions[i]}
            element={atom.element}
            color={CPK_COLORS[atom.element] || "#ccc"}
            renderMode={renderMode}
          />
        ))}

        {bonds.map((bond, i) => {
          const startIndex = atomIndexById.get(bond.from);
          const endIndex = atomIndexById.get(bond.to);
          if (startIndex === undefined || endIndex === undefined) return null;

          return (
            <Bond
              key={bond.id ?? `${bond.from}-${bond.to}-${i}`}
              start={atomPositions[startIndex]}
              end={atomPositions[endIndex]}
              renderMode={renderMode}
            />
          );
        })}

        <OrbitControls enablePan enableZoom enableDamping dampingFactor={0.08} />
      </Canvas>
    </div>
  );
}
