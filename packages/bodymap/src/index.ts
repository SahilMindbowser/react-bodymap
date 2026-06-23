export { BodyMap } from './components/BodyMap'
export { SYSTEM_COLORS, SYSTEM_LABELS } from './data/systems'
export { getRegions, getSnomedDisplay, getViewLabel, supportsRealisticVariant } from './data/regions'
export { DEFAULT_INTENSITY_COLORS, getIntensityColor } from './utils/intensity'
export { toBodyStructure } from './utils/fhir'
export type {
  BodyLayer,
  BodyMapMarker,
  BodyMapProps,
  BodyRegion,
  BodySide,
  BodySystem,
  BodyVariant,
  FhirBodyStructureDraft,
  GetRegionsOptions,
  RegionDefinition,
  RegionLaterality,
} from './types'
