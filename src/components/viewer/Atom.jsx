import { memo } from "react";
import { Sphere } from "@react-three/drei";

const VDW_RADII = {
  1: 1.2,
  6: 1.7,
  7: 1.55,
  8: 1.52,
  16: 1.8,
};

function Atom({ position, color, element, renderMode }) {
  const baseSize = 0.4;
  const sfSize = (VDW_RADII[element] || 1.6) * 0.25;

  let sphereSize = baseSize;
  let materialProps = { color };

  if (renderMode === "spacefill") {
    sphereSize = sfSize;
    materialProps = { color };
  }

  if (renderMode === "wireframe") {
    sphereSize = 0.15;
    materialProps = {
      color,
      wireframe: true,
      wireframeLinewidth: 1,
    };
  }

  return (
    <Sphere args={[sphereSize, 20, 20]} position={position}>
      <meshStandardMaterial {...materialProps} />
    </Sphere>
  );
}

export default memo(Atom);
