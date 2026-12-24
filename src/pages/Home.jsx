import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { FiAlertCircle, FiArrowRight, FiDatabase, FiGrid, FiHexagon, FiLoader, FiSearch } from "react-icons/fi";
import { fetchFullMolecule } from "../api/pubchem";
import { parseMolecule } from "../utils/parseMolecule";
import MoleculePanel from "../components/MoleculePanel/MoleculePanel";
import MoleculeInfo from "../components/MoleculeInfo/MoleculeInfo";
import MoleculeModal from "../components/MoleculeModal/MoleculeModal";
import ClickSpark from "../components/ClickSpark";
import SignalOrb from "../components/SignalOrb";
import Iridescence from "../components/Iridescence";
import "./Home.css";

const Aurora = lazy(() => import("../components/Aurora"));
const MoleculeViewer = lazy(() => import("../components/MoleculeViewer"));
const EXAMPLE_MOLECULES = ["Caffeine", "Aspirin", "Glucose"];

export default function Home() {
  const [input, setInput] = useState("");
  const [metadata, setMetadata] = useState(null);
  const [structure, setStructure] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const viewerRef = useRef(null);
  const closeModal = useCallback(() => setModalOpen(false), []);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = (event) => setReducedMotion(event.matches);

    motionQuery.addEventListener("change", updateMotionPreference);
    return () => motionQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (!loading && (structure || metadata)) {
      viewerRef.current?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  }, [loading, metadata, reducedMotion, structure]);

  const handleSearch = async (query = input) => {
    const searchTerm = String(query).trim();
    if (!searchTerm || loading) return;

    setLoading(true);
    setError("");
    setMetadata(null);
    setStructure(null);

    try {
      const result = await fetchFullMolecule(searchTerm);
      if (!result) {
        setError("We couldn't find that molecule. Check the spelling or try another name.");
        return;
      }

      if (result.structure) {
        const parsed3D = parseMolecule(result.structure);
        setStructure(parsed3D.structure);
      }

      if (result.metadata) {
        setMetadata({
          formula: result.metadata.MolecularFormula || "-",
          weight: result.metadata.MolecularWeight || "-",
          iupac: result.metadata.IUPACName || "-",
          title: result.metadata.Title || searchTerm,
        });
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong while loading this molecule. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleSearch();
  };

  const selectMolecule = (name) => {
    setInput(name);
    setModalOpen(false);
    handleSearch(name);
  };

  return (
    <main className="home-container">
      <div className="site-backdrop" aria-hidden="true">
        <Iridescence
          className="site-iridescence"
          color={[0.48, 0.72, 0.95]}
          speed={0.3}
          amplitude={0.22}
          brightness={1}
          saturation={1}
          opacity={0.82}
          resolution={0.9}
          mouseReact={false}
          clickSwirl={false}
        />
        <div className="site-backdrop-wash" />
      </div>
      <div className="page-shell">
        <header className="site-header">
          <a className="brand" href="/" aria-label="Molecule Studio home">
            <span className="brand-mark">
              <SignalOrb
                state="thinking"
                size={38}
                color="#167c86"
                highlight="#69d8c5"
                followPointer={false}
                ariaLabel="Molecule Studio logo"
              />
            </span>
            <span className="brand-name">MOLECULE<span>STUDIO</span></span>
          </a>
          <div className="data-source"><FiDatabase aria-hidden="true" /> Powered by PubChem</div>
        </header>

        <section className="hero" aria-labelledby="page-title">
          <div className="hero-aurora" aria-hidden="true">
            <Suspense fallback={null}>
              <Aurora
                colorStops={["#16b8c1", "#43d9bf", "#5295de"]}
                amplitude={0.55}
                blend={0.65}
                speed={0.35}
                height={0.42}
                scale={1.1}
                glow={0.45}
                brightness={0.75}
                layers={1}
                mouseInteraction
                lightMode
                paused={reducedMotion}
                dpr={1}
              />
            </Suspense>
          </div>

          <div className="hero-content">
            <p className="eyebrow"><span className="eyebrow-dot" /> INTERACTIVE MOLECULAR EXPLORER</p>
            <h1 id="page-title">See what <span>everything</span><br className="desktop-break" /> is made of.</h1>
            <p className="hero-description">
              Search a compound to reveal its structure in 3D and explore the chemistry behind it.
            </p>

            <div className="search-box">
              <ClickSpark
                className="search-spark"
                sparkColor={["#14c9cb", "#0288d1"]}
                sparkSize={8}
                sparkRadius={24}
                sparkCount={7}
                duration={420}
                shape="star"
                glow={0.25}
              >
                <form className="search-form" onSubmit={handleSubmit}>
                  <FiSearch className="search-icon" aria-hidden="true" />
                  <label className="visually-hidden" htmlFor="molecule-search">Search molecules</label>
                  <input
                    id="molecule-search"
                    type="search"
                    placeholder="Try caffeine, aspirin, or water"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    autoComplete="off"
                  />
                  <button className="load-btn" type="submit" disabled={loading || !input.trim()}>
                    {loading ? <FiLoader className="spin" aria-hidden="true" /> : <>Explore <FiArrowRight aria-hidden="true" /></>}
                    <span className="visually-hidden">{loading ? "Loading molecule" : "Explore molecule"}</span>
                  </button>
                </form>
              </ClickSpark>

              <button className="browse-btn" type="button" onClick={() => setModalOpen(true)}>
                <FiGrid aria-hidden="true" />
                Browse 50 molecules
              </button>

              {error && (
                <p className="error-box" role="alert">
                  <FiAlertCircle aria-hidden="true" /> {error}
                </p>
              )}
              {loading && (
                <p className="search-status" role="status" aria-live="polite">
                  <FiLoader className="spin" aria-hidden="true" /> Finding your molecule...
                </p>
              )}
            </div>

            <div className="quick-search">
              <span>POPULAR</span>
              {EXAMPLE_MOLECULES.map((name) => (
                <button
                  className="sample-chip"
                  key={name}
                  type="button"
                  onClick={() => {
                    setInput(name);
                    handleSearch(name);
                  }}
                  disabled={loading}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div className="hero-rule" aria-hidden="true" />
        </section>

        <section className="workspace" ref={viewerRef} aria-labelledby="workspace-title">
          <div className="workspace-heading">
            <div>
              <p className="section-kicker">YOUR WORKSPACE</p>
              <h2 id="workspace-title">{metadata?.title || "Molecule workspace"}</h2>
              <p className="workspace-caption">
                {metadata ? "Rotate, zoom, and inspect the molecular structure." : "Your next discovery starts with a molecule."}
              </p>
            </div>
            <span className={`workspace-status${loading ? " is-loading" : ""}`}>
              <span /> {loading ? "LOADING" : metadata || structure ? "READY" : "AWAITING SEARCH"}
            </span>
          </div>

          <div className="workspace-content">
            {loading ? (
              <div className="loading-state" role="status">
                <span className="loading-orbit"><FiHexagon aria-hidden="true" /></span>
                <p>Preparing your molecular view</p>
                <span className="loading-hint">Connecting to PubChem</span>
              </div>
            ) : structure || metadata ? (
              <MoleculePanel
                structure={structure ? (
                  <Suspense fallback={<div className="canvas-loading"><FiLoader className="spin" /> Preparing 3D viewer...</div>}>
                    <MoleculeViewer moleculeData={structure} />
                  </Suspense>
                ) : null}
                metadata={metadata ? <MoleculeInfo metadata={metadata} /> : null}
              />
            ) : (
              <div className="empty-state">
                <SignalOrb
                  className="empty-orb"
                  state="listening"
                  size={174}
                  color="#167c86"
                  highlight="#69d8c5"
                  followPointer={false}
                  ariaLabel="Molecule workspace listening for a search"
                />
                <div>
                  <p className="empty-title">A whole new perspective</p>
                  <p className="empty-copy">Search above to bring a molecule to life. Then drag to rotate and scroll to zoom.</p>
                </div>
              </div>
            )}
          </div>
        </section>

        <footer className="site-footer">
          <a href="https://phenomenalproductions.com.ng">
            PHENOMENAL SOFTWARES NIG. LTD
          </a>
        </footer>
      </div>

      <MoleculeModal
        open={modalOpen}
        onClose={closeModal}
        onSelect={selectMolecule}
      />
    </main>
  );
}
