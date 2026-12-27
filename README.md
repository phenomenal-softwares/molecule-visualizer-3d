# Molecule Visualizer 3D

Molecule Visualizer 3D is an interactive, client-side molecular explorer built with React and Three.js. It searches the PubChem REST API by molecule name or PubChem CID, retrieves compound metadata and 3D coordinates, and renders the resulting structure for exploration in the browser.

## Features

- Search compounds by common name or PubChem CID
- Browse a curated collection of 50 common molecules with confirmed 3D structures
- View molecular formula, molecular weight, IUPAC name, title, and PubChem CID
- Explore 3D molecular structures with interactive rotation and zoom
- Switch between 2D and 3D molecular views
- Use lazy-loaded 3D rendering with demand-based animation frames
- Experience responsive layouts, loading states, error handling, and reduced-motion support
- Discover elements and bonds through a clear, polished molecule workspace
- Use animated React Bits interfaces, including Aurora, Iridescence, ClickSpark, and SignalOrb effects

## Technology

| Category | Technology |
| --- | --- |
| Frontend framework | React 18 |
| Build tool | Vite |
| 3D rendering | Three.js, React Three Fiber |
| Three.js helpers | React Three Fiber Drei |
| HTTP client | Axios and native Fetch API |
| Icons | React Icons |
| Styling | Plain CSS |
| Data source | PubChem REST API |
| Deployment | Vercel |

## Color Palette

| Role | Color |
| --- | --- |
| Page background | `#F5F8F8` |
| Surface | `#FFFFFF` |
| Primary text | `#18313C` |
| Muted text | `#70838B` |
| Teal | `#179B9D` |
| Dark teal | `#137C82` |
| Secondary teal | `#20B8AF` |
| Accent gold | `#EDBA53` |
| Highlight blue | `#547FBE` |
| Deep blue | `#002247` |
| Aqua accent | `#14C9CB` |

## Dependencies

### Runtime dependencies

- `@react-three/drei` - Three.js helpers and abstractions
- `@react-three/fiber` - React renderer for Three.js
- `axios` - HTTP requests
- `react` - UI framework
- `react-dom` - React browser rendering
- `react-icons` - Icon components
- `three` - 3D rendering engine

### Development dependencies

- `vite` - Development server and production bundler
- `@vitejs/plugin-react` - React and JSX support for Vite
- `eslint` - JavaScript linting
- `eslint-plugin-react-hooks` - React Hooks lint rules
- `eslint-plugin-react-refresh` - React Fast Refresh lint rules
- `shadcn` - Component registry CLI

Install all dependencies with:

```sh
npm install
```

For this project on Vercel or in a legacy dependency environment, installation may use:

```sh
npm install --legacy-peer-deps
```

## Development

Start the local development server:

```sh
npm run dev
```

Create a production build:

```sh
npm run build
```

Preview the production build locally:

```sh
npm run preview
```

Run the configured linter:

```sh
npm run lint
```

No environment variables or API keys are required. The application reads compound data directly from the public PubChem REST API. React Bits components use JavaScript and CSS variants rather than Tailwind CSS.

To add or update a React Bits component from the configured registry:

```sh
npx shadcn@latest add @react-bits/<ComponentName>-JS-CSS
```

## Requirement

- Node.js 18 or later
- npm
- A modern browser with WebGL support
- Internet access to retrieve live compound data from PubChem

## Project Structure

```text
.
|-- public/
|   `-- icon.webp
|-- src/
|   |-- api/
|   |   `-- pubchem.js
|   |-- assets/
|   |-- components/
|   |   |-- Atom/
|   |   |-- MoleculeInfo/
|   |   |-- MoleculeModal/
|   |   |-- MoleculePanel/
|   |   |-- SplashScreen/
|   |   |-- viewer/
|   |   |-- Aurora.jsx
|   |   |-- ClickSpark.jsx
|   |   |-- Iridescence.jsx
|   |   `-- SignalOrb.jsx
|   |-- data/
|   |   `-- moleculeNames.js
|   |-- pages/
|   |   `-- Home.jsx
|   |-- utils/
|   |   `-- parseMolecule.js
|   |-- App.jsx
|   |-- colors.css
|   |-- index.css
|   `-- styles.css
|-- vercel.json
`-- vite.config.js
```

## Prospective Features

- Search by chemical formula or SMILES
- Add favorites and a searchable discovery history
- Support higher-quality atom labels and element legends
- Add measurements for bond lengths and bond angles
- Save or share molecular views
- Cache PubChem responses for faster repeated searches
- Add accessibility controls for keyboard-only 3D navigation
- Include additional scientific properties and compound classifications

## Authorship

- **Author:** Abiodun Ojo
- **Company:** PHENOMENAL SOFTWARES NIG. LTD (RC 9615166)
- **Website:** https://phenomenalproductions.com.ng
- **Date:** December 05, 2025
