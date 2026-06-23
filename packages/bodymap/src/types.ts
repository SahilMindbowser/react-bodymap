export type BodySystem =
  | 'neurological'
  | 'respiratory'
  | 'cardiovascular'
  | 'digestive'
  | 'urinary'
  | 'endocrine'
  | 'musculoskeletal'
  | 'reproductive'

export type BodySide = 'front' | 'back'
export type BodyLayer = 'external' | 'internal'
export type BodyVariant = 'schematic' | 'realistic'
export type RegionLaterality = 'left' | 'right' | 'bilateral'

export interface RegionDefinition {
  id: string
  name: string
  system: BodySystem
  color: string
  d: string
  side?: RegionLaterality
  snomedCode?: string
}

export interface BodyRegion {
  id: string
  name: string
  system: BodySystem
  side?: RegionLaterality
  snomedCode?: string
  layer: BodyLayer
  viewSide: BodySide
  color: string
  d: string
}

export interface BodyMapMarker {
  regionId: string
  intensity?: number
  color?: string
  label?: string
}

export interface GetRegionsOptions {
  side: BodySide
  layer: BodyLayer
}

export interface FhirBodyStructureDraft {
  resourceType: 'BodyStructure'
  active: boolean
  patient: { reference: string }
  location: {
    coding: Array<{
      system: string
      code: string
      display: string
    }>
  }
  description?: string
}

export interface BodyMapProps {
  side?: BodySide
  layer?: BodyLayer
  variant?: BodyVariant
  selectedRegionId?: string
  defaultSelectedRegionId?: string
  onRegionSelect?: (region: BodyRegion) => void
  markers?: BodyMapMarker[]
  readOnly?: boolean
  disabledRegionIds?: string[]
  onRegionClick?: (region: BodyRegion, event: React.MouseEvent<SVGPathElement>) => void
  onRegionFocus?: (region: BodyRegion) => void
  showTooltip?: boolean
  renderTooltip?: (region: BodyRegion) => React.ReactNode
  scale?: number
  className?: string
  ariaLabel?: string
  intensityColors?: string[]
}

export const VIEWBOX = '0 0 220 500' as const

export const SILHOUETTE_FRONT = `
  M 110,8
  C 95,8 86,22 86,42
  C 86,52 90,60 96,64
  L 96,72
  C 90,74 84,76 78,80
  C 70,84 64,92 60,102
  L 55,150
  L 50,200
  L 48,238
  C 46,244 48,252 54,254
  C 60,254 64,250 66,244
  L 70,232
  L 76,200
  L 82,150
  L 82,170
  L 80,210
  L 78,250
  L 82,272
  L 84,330
  L 86,400
  L 84,440
  L 82,455
  C 80,462 86,465 92,463
  L 106,460
  L 108,440
  L 109,400
  L 110,330
  L 111,260
  L 112,330
  L 113,400
  L 114,440
  L 116,460
  L 130,463
  C 136,465 142,462 140,455
  L 138,440
  L 136,400
  L 138,330
  L 140,272
  L 144,250
  L 142,210
  L 140,170
  L 140,150
  L 146,200
  L 152,232
  L 156,244
  C 158,250 162,254 168,254
  C 174,252 176,244 174,238
  L 172,200
  L 167,150
  L 162,102
  C 158,92 152,84 144,80
  C 138,76 132,74 126,72
  L 126,64
  C 132,60 136,52 136,42
  C 136,22 125,8 110,8
  Z
`.trim()
