# @clinical/react-bodymap

Interactive clinical body map React component for healthcare applications. Male body silhouette with front/back views, external/internal organ layers, schematic and realistic rendering, pain intensity markers, SNOMED CT metadata, and FHIR BodyStructure export.

## Quick start

```tsx
import { BodyMap, type BodyMapMarker } from '@clinical/react-bodymap'
import '@clinical/react-bodymap/style.css'

<BodyMap
  side="back"
  layer="external"
  variant="schematic"
  markers={[{ regionId: 'lower-back', intensity: 7 }]}
  onRegionSelect={(region) => console.log(region.snomedCode)}
/>
```

## Documentation

See [docs/FEATURES.md](docs/FEATURES.md) for feature overview, real-world use cases, and v2 roadmap.

## Development

```bash
cd react-bodymap
npm install
npm run dev      # demo at http://localhost:5174
npm test
npm run build
```
