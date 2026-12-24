import moleculeNames from "../../data/moleculeNames";
import { useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";
import "./MoleculeModal.css";

export default function MoleculeModal({ open, onClose, onSelect }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-content" role="dialog" aria-modal="true" aria-labelledby="molecule-modal-title">
        <div className="modal-header">
          <div>
            <p className="modal-kicker">QUICK BROWSE</p>
            <h2 id="molecule-modal-title">Popular molecules</h2>
            <p className="modal-caption">{moleculeNames.length} compounds to explore</p>
          </div>
          <button ref={closeButtonRef} className="close-btn" type="button" onClick={onClose} aria-label="Close molecule list">
            <FiX size={24} />
          </button>
        </div>

        <div className="modal-grid">
          {moleculeNames.map((name) => (
            <button
              key={name}
              className="molecule-btn"
              onClick={() => {
                onSelect(name);
                onClose();
              }}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
