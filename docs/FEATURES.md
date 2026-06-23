# Clinical BodyMap — Features & Use Cases

This document describes what `@clinical/react-bodymap` provides today, how it maps to real healthcare application workflows, and proposed direction for v2.

---

## What the library does

`@clinical/react-bodymap` is a React component library that renders an interactive male body diagram. Clinicians and patients can click anatomical regions to record where symptoms, pain, wounds, or findings occur — without building a custom SVG body map in every application.

The library ships **only the diagram component**. Your application owns forms, validation, persistence, and workflow logic.

---

## Core features (v1)

### Diagram views

| Feature | Options | Notes |
|---------|---------|-------|
| Body layer | External, Internal | External = skin/musculoskeletal regions; Internal = organs |
| View angle | Front, Back | Posterior view for back pain, pressure injuries, etc. |
| Diagram style | Schematic, Realistic | Realistic uses anatomical illustration (external front only); other views fall back to schematic |

Five supported combinations:

1. External · Front · Realistic
2. External · Front · Schematic
3. External · Back · Schematic
4. Internal · Front · Schematic
5. Internal · Back · Schematic

### Interaction

- **Region selection** — Click or keyboard (Enter/Space) to select a body part
- **Multi-marker overlay** — Highlight multiple regions with pain/finding severity (1–10 color scale)
- **Read-only mode** — Display documented findings without allowing edits
- **Disabled regions** — Block specific regions from interaction
- **Tooltips** — Hover labels with region name and body system
- **Accessibility** — ARIA labels, keyboard navigation, reduced-motion support

### Clinical metadata

- **SNOMED CT codes** — Optional code on each region for terminology alignment
- **Body systems** — Neurological, respiratory, cardiovascular, digestive, urinary, endocrine, musculoskeletal, reproductive
- **FHIR export helper** — `toBodyStructure()` generates a draft FHIR R4 BodyStructure resource for EHR integration

### Customization

- CSS custom properties for theming (skin fill, selection stroke, intensity colors)
- `className` support including `bodymap--fit` and `bodymap--thumbnail` for constrained layouts
- Configurable intensity color scale (default: yellow → red gradient)

---

## Real-life application use cases

### 1. Pain assessment (in-clinic & telehealth)

**Scenario:** A nurse documents patient-reported pain during a visit.

**How BodyMap is used:**
- Patient or clinician clicks affected areas on the external front/back diagram
- Application captures severity (1–10) per region via your form UI
- Markers render on the map; data saves to the encounter record

**Why it matters:** Visual pain mapping is faster and more precise than free-text alone. Supports standardized pain scales (NRS 0–10) required by quality measures.

**Demo example:** Pain assessment tab

---

### 2. Chronic pain / rheumatology chart review

**Scenario:** A physician reviews prior visit findings before a follow-up.

**How BodyMap is used:**
- Read-only mode displays previously documented pain locations
- Intensity colors show severity at a glance
- Back view common for lumbar/radicular pain patterns

**Why it matters:** Clinicians quickly see longitudinal patterns without re-reading narrative notes.

**Demo example:** Patient chart tab

---

### 3. Wound & pressure injury documentation

**Scenario:** Wound care nurse documents pressure ulcer location on admission.

**How BodyMap is used:**
- External back schematic for sacrum, heels, scapulae
- Markers indicate wound stage/severity by region
- SNOMED codes map to FHIR BodyStructure for wound assessment profiles

**Why it matters:** CMS quality measures track hospital-acquired pressure ulcers. Structured body-site documentation supports interoperability (HL7 FHIR wound assessment IG).

---

### 4. Symptom localization (internal organs)

**Scenario:** Patient reports abdominal pain; clinician localizes to organ level.

**How BodyMap is used:**
- Switch to Internal · Front view
- Select liver, stomach, colon, etc.
- Combine with symptom type in your form (pain, nausea, bloating)

**Why it matters:** Post-coordinated coding (symptom + body site separately) aligns with FHIR Symptoms IG and SNOMED best practices.

---

### 5. Patient intake / pre-visit questionnaire

**Scenario:** Patient completes a pre-visit form at home describing where they feel symptoms.

**How BodyMap is used:**
- Realistic external front view for patient-friendly UI
- Mobile-responsive diagram in a portal
- Submitted regions feed into the EHR before the visit

**Why it matters:** Reduces history-taking time and improves chief-complaint accuracy.

---

### 6. Physical therapy & rehabilitation

**Scenario:** PT tracks treatment areas and progress over sessions.

**How BodyMap is used:**
- External schematic for joint/muscle regions (shoulder, knee, lumbar)
- Markers updated each session with pain/stiffness scores
- Read-only comparison of prior vs. current visit

**Why it matters:** Visual progress tracking complements ROM and strength metrics.

---

### 7. EHR / FHIR integration

**Scenario:** Documented body site must exchange with another system.

**How BodyMap is used:**
```tsx
const fhir = toBodyStructure(selectedRegion, 'Patient/123')
// → BodyStructure resource with SNOMED coding
```

**Why it matters:** USCDI and FHIR US Core support structured body-site documentation for observations and conditions.

---

## Anatomy coverage (v1)

### External (front & back)
Head, neck, shoulders, chest, abdomen, pelvis, arms, forearms, hands, thighs, knees, shins, feet; back includes scapulae, mid/lower back, glutes, hamstrings, calves.

### Internal (front & back)
Brain, lungs, heart, liver, stomach, kidneys, intestines, bladder, spine segments; posterior includes spinal cord, vertebrae, adrenal glands.

~20 external regions per side, ~18 internal front, ~12 internal back.

---

## Integration pattern

```tsx
import { BodyMap, type BodyMapMarker } from '@clinical/react-bodymap'
import '@clinical/react-bodymap/style.css'

function EncounterPainForm() {
  const [markers, setMarkers] = useState<BodyMapMarker[]>([])

  return (
    <div className="grid grid-cols-2 gap-4">
      <BodyMap
        side="front"
        layer="external"
        variant="realistic"
        markers={markers}
        onRegionSelect={(region) => {
          // Your app opens severity picker, then updates markers
        }}
      />
      {/* Your form: severity, duration, symptom type, save button */}
    </div>
  )
}
```

The library does **not** include form fields, patient demographics, or API calls — those are application concerns.

---

## Proposed v2 roadmap

### High priority

| Feature | Rationale |
|---------|-----------|
| **Pin/marker mode** | Place point markers (wounds, injections) at x/y coordinates, not just region fills — needed for wound care and vaccine documentation |
| **Zoom & pan** | Mobile and detailed region selection (e.g., hand sub-regions) |
| **Left/right laterality toggle** | Explicit laterality field on exported FHIR resources |
| **Realistic back & internal views** | Additional SVG assets for consistent visual quality |
| **Smaller bundle** | Lazy-load realistic SVG; tree-shake region data per view |

### Medium priority

| Feature | Rationale |
|---------|-----------|
| **Sub-region drill-down** | Click abdomen → zoom to organ sub-map |
| **Custom region sets** | Allow apps to enable/disable regions (e.g., dermatology vs. ortho) |
| **Annotation labels** | Text labels on map ("Surgical site", "Biopsy") |
| **Comparison mode** | Side-by-side before/after or visit-over-visit diff |
| **i18n** | Localized region names (Spanish, etc.) |
| **Print/PDF export** | Snapshot of marked diagram for clinical summaries |

### Standards & interoperability

| Feature | Rationale |
|---------|-----------|
| **Expanded SNOMED coverage** | Map all regions to SNOMED body structure codes |
| **LOINC pain observation helper** | Map marker + severity to standard LOINC codes |
| **FHIR Questionnaire builder** | Generate Questionnaire/QuestionnaireResponse templates from map config |
| **BodyStructure clock-face** | Wound undermining position (2 o'clock, etc.) per HL7 wound profiles |

### Developer experience

| Feature | Rationale |
|---------|-----------|
| **Storybook** | Interactive prop documentation |
| **React Native port** | Mobile clinical apps |
| **Vue/Svelte adapters** | Framework-agnostic core + thin wrappers |
| **npm publish** | Scoped package with CI/CD and semantic versioning |
| **Theme presets** | Built-in clinical light/dark/high-contrast themes |

### Out of scope for v2 (application layer)

These remain consumer responsibilities unless explicitly requested:

- Symptom type / frequency / duration forms
- Patient authentication and chart context
- EHR write-back APIs
- Clinical decision support rules

---

## Summary

v1 delivers a reusable, SNOMED-aware, FHIR-friendly body diagram for the most common clinical documentation patterns: pain assessment, symptom localization, wound mapping, and chart review. v2 should focus on precision (pins, zoom, laterality), visual completeness (more realistic views), and deeper standards integration — while keeping the library focused on the map itself.
