# SHELL2CLEAR — Industrial Biotechnology Command Center
**From Shell Waste to Cleaner Water**  
*BioValor’26 — Waste to Wealth Hackathon*

---

## 1. Problem Statement & Solution

**Problem Statement:** Coastal seafood processing generates millions of tons of crustacean shell waste while textile dye-houses discharge toxic colored effluents often treated with synthetic aluminium and ferric coagulants that leave hazardous non-biodegradable sludge.

**Solution:** **Shell2Clear** is an industrial biotechnology command center web application designed for the resource-efficient recovery of chitin from shrimp and crab shell waste, thermochemical conversion into chitosan bio-flocculant, and deployment for textile wastewater remediation—combining a 3D facility digital twin, deterministic 18-stage process simulation, material balance, cost intelligence, and experimental QC tracking.

### Primary Circular Process Chain
```
Crustacean Shell Waste (Raw intake)
  → Sorting, Washing, Dewatering & Mechanical Grinding (Zone A)
  → Chemical Deproteinization (1.25M NaOH @ 70°C, Zone B)
  → Acidic Demineralization (1.0M HCl @ 30°C, Zone B)
  → Neutralization Washing & α-Chitin Tray Drying (Zone B)
  → Heterogeneous Thermochemical Deacetylation (50% w/w NaOH @ 105°C, Zone C)
  → Chitosan Dissolution, Polish Filtration, Reprecipitation & Micronization (Zone C)
  → Analytical Quality Verification (% DDA > 85%, Zone E)
  → Textile Dye Effluent Equalization & Precision Dosing (Zone D)
  → High-Shear Flash Mixing & Polymer Bridging Flocculation (Zone D)
  → Lamella Clarification & Supernatant Decantation (Zone D)
  → Sludge Dewatering & Segregated Acid/Alkaline Neutralization (Zone F)
```

---

## 2. Key Architecture & Technology Stack

- **Frontend & Framework:** React 18, Vite, TypeScript
- **Styling & Aesthetics:** Tailwind CSS with custom Obsidian & Blueprint grid palettes
- **3D Visualization & Digital Twin:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Scientific Visualizations:** Recharts (responsive SVG charts), Lucide React (industrial icons)
- **Zero Paid Dependencies:** 100% offline-ready, browser-side calculations, zero external API keys or paid services required.

---

## 3. Quickstart & Installation

### Step 1: Clone and navigate to the project directory
```powershell
git clone https://github.com/mukeshnaga2008/shell2clear.git
cd shell2clear
```

### Step 2: Install dependencies (if not already installed)
```powershell
npm install
```

### Step 3: Run the Development Server
```powershell
npm run dev
```
Open your browser and navigate to `http://localhost:5173` (or the URL displayed in PowerShell).

### Step 4: Build for Production
```powershell
npm run build
npm run preview
```

---

## 4. Blender 3D Model Integration Guide

Shell2Clear includes an interactive procedural 3D plant by default, but also supports loading your own local Blender-modeled facility:

1. **In Blender:** Open your 3D bioprocess facility model.
2. Go to **File → Export → glTF 2.0 (.glb/.gltf)**.
3. Select **glTF Binary (.glb)** format.
4. Under **Transform**, ensure **+Y Up** is checked.
5. Under **Geometry**, check **Apply Modifiers** and **Normals**.
6. Export the `.glb` file to your local computer.
7. **In Shell2Clear:** Open the **3D Facility Plant** page, click the **Upload icon** in the viewport toolbar, and select your `.glb` file. The model will be auto-centered and rendered in the interactive Three.js viewport.

---

## 5. Hackathon Presentation Script (for Judges)

> **"Respected Judges of BioValor’26,**
>
> Every year, coastal seafood processing generates over 8 million tons of crustacean shell waste that decomposes in landfills, emitting methane and polluting coastal waters. Simultaneously, textile dyehouses discharge billions of litres of toxic effluent treated with synthetic aluminium and ferric salts, generating hazardous non-biodegradable sludge that leaches neurotoxic aluminium.
>
> **Shell2Clear transforms this waste into wealth.**
>
> Our platform models an integrated, closed-loop biorefinery:
> 1. We take 1,000 kg of raw shrimp and crab shell waste.
> 2. Through stoichiometric deproteinization and demineralization, we recover 147 kg of pure α-chitin.
> 3. Through thermochemical deacetylation, we synthesize 124.95 kg of high-purity polycationic chitosan bio-flocculant with over 85% degree of deacetylation.
> 4. In our interactive wastewater intelligence console, you can see that just 25 mg/L of this bio-flocculant achieves over 90% turbidity reduction and 85% color decolorization on textile dye effluent.
> 5. Economically, our chemical cost is competitive at ~₹18.75/m³, with non-toxic, readily dewaterable organic sludge.
>
> Furthermore, in strict adherence to scientific rigor, our operating system strictly delineates between planning simulations and empirical laboratory jar tests. Thank you!"

---

## 6. Functional Verification Checklist

- [x] **Cinematic Landing Page:** 3D hero molecule, glowing typography, mission description, and real launch actions.
- [x] **Command Center Navigation:** 11 dedicated pages with responsive collapsible sidebar and top status bar.
- [x] **Interactive 3D Plant:** Real Three.js Canvas with 24 procedural units across Zones A-F, orbit controls, camera presets, and particle flows.
- [x] **Deterministic Process Simulator:** 18 continuous stages with operational conditions, equipment linking, and event telemetry.
- [x] **Material Balance Intelligence:** Dynamic mathematical calculations with sliders and CSV export.
- [x] **Chitosan Production & QC:** FTIR Degree of Deacetylation tracking and QC batch registry.
- [x] **Wastewater Treatment Intelligence:** Mode A simulation curve and Mode B empirical observation recording.
- [x] **Cost Intelligence:** Detailed OPEX breakdown, Indian Rupee (₹) formatting, and commercial coagulant comparison.
- [x] **Sustainability & Residuals:** Segregated acid/alkali streams, protein liquor recovery, and non-toxic sludge handling.
- [x] **Experimental Lab:** Data repository with CSV import/export and validation.
- [x] **Printable Technical Dossier:** Instant browser print-to-PDF formatting and comprehensive export.

---

## Limitations

- **Simulation Calibration:** The 18-stage material balance and OPEX calculations ($\sim\text{₹}18.75/\text{m}^3$) are deterministic engineering planning models; empirical jar-test curves must be calibrated per textile dye-house effluent profile.
- **Single-Browser State:** Experimental lab logs are persisted locally in the browser rather than a multi-user backend database.

## Development Roadmap

- [x] 24-unit procedural Three.js plant, 18-stage simulator, glTF/Blender model loader, and empirical jar-test logging.
- [ ] Add Vitest verification tests for stoichiometric mass-balance and cost-intelligence formulas.
- [ ] Add JSON/CSV batch telemetry import templates for FTIR `%DDA` spectroscopy outputs.

## Scientific & Process References

- **Thermochemical Chitin-to-Chitosan Conversion:** Acidic demineralization (`1.0M HCl`), alkaline deproteinization (`1.25M NaOH`), and heterogeneous deacetylation (`50% w/w NaOH`) targeting `%DDA > 85%`.

## License

Licensed under the [MIT License](./LICENSE).

