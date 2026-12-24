import "./MoleculeInfo.css";

function renderFormula(formula) {
  if (!formula) return "—";

  return formula.split(/(\d+)/).map((part, index) => (
    /^\d+$/.test(part) ? <sub key={`${part}-${index}`}>{part}</sub> : part
  ));
}

export default function MoleculeInfo({ metadata }) {
  if (!metadata) {
    return (
      <div className="mol-info empty">
        <p>No molecule loaded yet.</p>
      </div>
    );
  }

  const { title, formula, weight, iupac } = metadata;

  return (
    <div className="mol-info">
      <h2 className="mol-title">Molecular Information</h2>

      <div className="mol-row">
        <span className="label">Common Name:</span>
        <span className="value">{title || "—"}</span>
      </div>

      <div className="mol-row">
        <span className="label">IUPAC Name:</span>
        <span className="value">{iupac || "—"}</span>
      </div>

      <div className="mol-row">
        <span className="label">Chemical Formula:</span>
        <span className="value formula">{renderFormula(formula)}</span>
      </div>

      <div className="mol-row">
        <span className="label">Molecular Weight:</span>
        <span className="value">{weight ? `${weight} g/mol` : "—"}</span>
      </div>
    </div>
  );
}
