import type { RegionDefinition } from '../../types'

export const internalBack: RegionDefinition[] = [
  { id: 'brain-back', name: 'Brain (occipital)', system: 'neurological', color: '#F8BBD0', d: 'M 110,12 C 128,12 132,32 130,50 C 128,55 124,58 120,56 C 116,54 113,55 110,57 C 107,55 104,54 100,56 C 96,58 92,55 90,50 C 88,32 92,12 110,12 Z', snomedCode: '12738006' },
  { id: 'cerebellum', name: 'Cerebellum', system: 'neurological', color: '#CE93D8', d: 'M 96,52 C 96,60 104,64 110,64 C 116,64 124,60 124,52 C 120,50 114,52 110,54 C 106,52 100,50 96,52 Z', snomedCode: '113305005' },
  { id: 'spinal-cord', name: 'Spinal cord', system: 'neurological', color: '#FFEB3B', d: 'M 108,68 L 108,260 L 112,260 L 112,68 Z', snomedCode: '2748008' },
  { id: 'vertebra-c', name: 'Cervical spine', system: 'musculoskeletal', color: '#90A4AE', d: 'M 104,72 L 104,108 L 116,108 L 116,72 Z', snomedCode: '122494005' },
  { id: 'vertebra-t', name: 'Thoracic spine', system: 'musculoskeletal', color: '#78909C', d: 'M 104,108 L 104,180 L 116,180 L 116,108 Z', snomedCode: '35769007' },
  { id: 'vertebra-l', name: 'Lumbar spine', system: 'musculoskeletal', color: '#607D8B', d: 'M 104,180 L 104,230 L 116,230 L 116,180 Z', snomedCode: '421060004' },
  { id: 'sacrum', name: 'Sacrum / Coccyx', system: 'musculoskeletal', color: '#455A64', d: 'M 104,230 L 102,265 L 118,265 L 116,230 Z', snomedCode: '287274001' },
  { id: 'left-lung-back', name: 'Left lung (posterior)', system: 'respiratory', color: '#FFB74D', d: 'M 78,96 C 70,100 66,118 68,148 C 70,160 78,166 90,162 L 100,140 L 100,108 C 100,98 88,92 78,96 Z', side: 'left', snomedCode: '7771000' },
  { id: 'right-lung-back', name: 'Right lung (posterior)', system: 'respiratory', color: '#FFB74D', d: 'M 142,96 C 150,100 154,118 152,148 C 150,160 142,166 130,162 L 120,140 L 120,108 C 120,98 132,92 142,96 Z', side: 'right', snomedCode: '3348006' },
  { id: 'left-kidney-back', name: 'Left kidney', system: 'urinary', color: '#00838F', d: 'M 82,180 C 76,182 72,196 76,208 C 80,218 90,218 92,208 C 94,196 94,184 90,180 C 87,178 84,178 82,180 Z', side: 'left', snomedCode: '18639004' },
  { id: 'right-kidney-back', name: 'Right kidney', system: 'urinary', color: '#00838F', d: 'M 138,180 C 144,182 148,196 144,208 C 140,218 130,218 128,208 C 126,196 126,184 130,180 C 133,178 136,178 138,180 Z', side: 'right', snomedCode: '9846003' },
  { id: 'adrenal-l', name: 'Left adrenal', system: 'endocrine', color: '#AB47BC', d: 'M 82,172 C 80,176 84,180 88,180 C 92,180 94,176 92,172 C 90,170 84,170 82,172 Z', side: 'left', snomedCode: '23451007' },
  { id: 'adrenal-r', name: 'Right adrenal', system: 'endocrine', color: '#AB47BC', d: 'M 138,172 C 136,176 140,180 144,180 C 148,180 150,176 148,172 C 146,170 140,170 138,172 Z', side: 'right', snomedCode: '23451007' },
]
