# SHELL2CLEAR — System Architecture

> Branch: `sovereign-v2` • Repository: `mukeshnaga2008/shell2clear` • Status: Prototype / Industrial Biotechnology Simulator

## Overview

SHELL2CLEAR models a circular crustacean-shell-to-chitosan recovery and textile wastewater remediation command center using React 18, TypeScript, Recharts, and a procedural Three.js / React Three Fiber 3D plant digital twin.

## Component Architecture

```mermaid
flowchart LR
  subgraph Data["Domain Parameters"]
    EQ["src/data/facilityEquipment.ts"]
    ST["src/data/processStages.ts"]
    IL["src/data/illustrativeData.ts"]
  end

  subgraph Calc["Process Engineering Modules"]
    MB["src/lib/materialBalance.ts"]
    TM["src/lib/treatmentMetrics.ts"]
    EC["src/lib/economics.ts"]
    CA["src/lib/calculations.ts"]
    CSV["src/lib/csv.ts"]
  end

  subgraph Scene["3D Procedural Plant"]
    PS["src/three/PlantScene.tsx"]
    EP["src/three/EquipmentProcedural.tsx"]
    PP["src/three/ProcessParticles.tsx"]
  end

  subgraph UI["React 18 Command Center"]
    PAGES["Overview / PlantViewer3D / ProcessSimulator /<br/>ChitosanProduction / WastewaterTreatment /<br/>MaterialBalance / CostIntelligence / Sustainability / Reports"]
  end

  Data --> Calc
  Data --> Scene
  Calc --> UI
  Scene --> UI
```

## Scientific & Engineering Boundaries

- Inputs in `src/data/illustrativeData.ts` are **illustrative / stoichiometric scenario values**, explicitly labeled by `src/components/common/IllustrativeBanner.tsx`.
- Requires pilot-plant experimental calibration before industrial deployment or techno-economic investment decisions.
