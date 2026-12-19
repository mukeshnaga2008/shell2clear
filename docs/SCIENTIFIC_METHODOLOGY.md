# SHELL2CLEAR — Scientific Methodology & Limitations

## Process Scope

- **Feedstock:** Crustacean shell waste (chitin extraction pathway → demineralization, deproteinization, deacetylation to chitosan).
- **Application:** Chitosan-assisted adsorption / remediation modeling for textile wastewater treatment.
- **Software Modules (`src/lib/`):** Mass balance (`materialBalance.ts`), treatment efficiency metrics (`treatmentMetrics.ts`), cost estimation (`economics.ts`), and CSV export (`csv.ts`).

## Limitations

1. **Illustrative Scenario Data:** Default coefficients are literature-inspired / illustrative values rather than metered pilot-plant readings.
2. **No Wet-Lab Claims:** Output curves are computational simulations and must be validated experimentally (e.g., FTIR, degree of deacetylation, jar-test COD/color removal assays).
