import MoleculeCanvas from "./viewer/MoleculeCanvas";

export default function MoleculeViewer({ moleculeData, renderMode }) {
  return (
    <div className="molecule-viewer">
      {moleculeData ? (
        <MoleculeCanvas molecule={moleculeData} renderMode={renderMode} />
      ) : null}
    </div>
  );
}
