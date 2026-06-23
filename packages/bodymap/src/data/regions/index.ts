import type { BodyLayer, BodyRegion, BodySide, GetRegionsOptions, RegionDefinition } from '../../types'
import { externalBack } from './external-back'
import { externalFront } from './external-front'
import { internalBack } from './internal-back'
import { internalFront } from './internal-front'

const SNOMED_DISPLAY: Record<string, string> = {
  '69536005': 'Head structure',
  '45048000': 'Neck structure',
  '917750009': 'Shoulder region structure',
  '51185008': 'Thoracic structure',
  '368209003': 'Upper arm structure',
  '14975008': 'Forearm structure',
  '85562004': 'Hand structure',
  '818983003': 'Abdomen',
  '12921003': 'Structure of pelvis',
  '61396006': 'Thigh structure',
  '67570004': 'Knee region structure',
  '32696007': 'Lower leg structure',
  '56459004': 'Foot structure',
  '79601000': 'Scapular region structure',
  '77568009': 'Structure of back of trunk',
  '37822005': 'Structure of lumbar region of back',
  '362677007': 'Buttock structure',
  '12738006': 'Brain structure',
  '372073006': 'Structure of paranasal sinus',
  '69748006': 'Thyroid structure',
  '44567001': 'Tracheal structure',
  '7771000': 'Left lung structure',
  '3348006': 'Right lung structure',
  '80891009': 'Heart structure',
  '10200004': 'Liver structure',
  '69695003': 'Stomach structure',
  '15776009': 'Pancreatic structure',
  '78961009': 'Splenic structure',
  '18639004': 'Left kidney structure',
  '9846003': 'Right kidney structure',
  '303150005': 'Small intestine structure',
  '71854001': 'Colon structure',
  '66754008': 'Appendix structure',
  '89837001': 'Urinary bladder structure',
  '421060004': 'Structure of lumbar vertebral column',
  '113305005': 'Cerebellar structure',
  '2748008': 'Spinal cord structure',
  '122494005': 'Cervical vertebral column region',
  '35769007': 'Thoracic vertebral column region',
  '287274001': 'Entire skin of coccygeal region',
  '23451007': 'Adrenal structure',
}

function toBodyRegion(def: RegionDefinition, layer: BodyLayer, viewSide: BodySide): BodyRegion {
  return {
    id: def.id,
    name: def.name,
    system: def.system,
    side: def.side,
    snomedCode: def.snomedCode,
    layer,
    viewSide,
    color: def.color,
    d: def.d,
  }
}

function getRegionDefinitions(side: BodySide, layer: BodyLayer): RegionDefinition[] {
  if (layer === 'internal') {
    return side === 'front' ? internalFront : internalBack
  }
  return side === 'front' ? externalFront : externalBack
}

export function getRegions(options: GetRegionsOptions): BodyRegion[] {
  const { side, layer } = options
  return getRegionDefinitions(side, layer).map((def) => toBodyRegion(def, layer, side))
}

export function getSnomedDisplay(code: string): string {
  return SNOMED_DISPLAY[code] ?? code
}

export function supportsRealisticVariant(side: BodySide, layer: BodyLayer): boolean {
  return side === 'front' && layer === 'external'
}

export function getViewLabel(side: BodySide, layer: BodyLayer, variant: 'schematic' | 'realistic'): string {
  const layerLabel = layer === 'external' ? 'External body' : 'Internal organs'
  const sideLabel = side === 'front' ? 'Front' : 'Back'
  const styleLabel = variant === 'realistic' ? 'Realistic' : 'Schematic'
  return `${styleLabel} · ${layerLabel} · ${sideLabel}`
}
