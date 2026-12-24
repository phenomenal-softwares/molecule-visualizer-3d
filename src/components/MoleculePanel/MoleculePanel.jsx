import { useState } from "react";
import "./MoleculePanel.css";

export default function MoleculePanel({ structure, metadata }) {
  const [tab, setTab] = useState(() => structure ? "structure" : "info");

  return (
    <div className="mol-panel">
      <div className="mol-tabs" role="group" aria-label="Molecule details">
        <button
          type="button"
          className={tab === "structure" ? "active" : ""}
          aria-pressed={tab === "structure"}
          disabled={!structure}
          onClick={() => setTab("structure")}
        >
          3D structure
        </button>

        <button
          type="button"
          className={tab === "info" ? "active" : ""}
          aria-pressed={tab === "info"}
          disabled={!metadata}
          onClick={() => setTab("info")}
        >
          Compound details
        </button>
      </div>

      <div className="mol-content">
        <div className={`mol-view${tab === "structure" ? " is-active" : ""}`} hidden={tab !== "structure"}>
          {structure}
        </div>
        <div className={`mol-view${tab === "info" ? " is-active" : ""}`} hidden={tab !== "info"}>
          {metadata}
        </div>
      </div>
    </div>
  );
}
