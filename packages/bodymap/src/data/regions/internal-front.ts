import type { RegionDefinition } from '../../types'

export const internalFront: RegionDefinition[] = [
  { id: 'brain', name: 'Brain', system: 'neurological', color: '#F8BBD0', d: 'M 110,12 C 128,12 132,32 130,50 C 128,55 124,58 120,56 C 116,54 113,55 110,57 C 107,55 104,54 100,56 C 96,58 92,55 90,50 C 88,32 92,12 110,12 Z', snomedCode: '12738006' },
  { id: 'sinuses', name: 'Sinuses', system: 'respiratory', color: '#FFE0B2', d: 'M 100,52 C 100,58 104,62 110,62 C 116,62 120,58 120,52 C 118,50 114,50 110,52 C 106,50 102,50 100,52 Z', snomedCode: '372073006' },
  { id: 'thyroid', name: 'Thyroid', system: 'endocrine', color: '#CE93D8', d: 'M 102,78 C 99,82 100,88 105,88 L 110,84 L 115,88 C 120,88 121,82 118,78 C 115,76 105,76 102,78 Z', snomedCode: '69748006' },
  { id: 'trachea', name: 'Trachea', system: 'respiratory', color: '#FFCC80', d: 'M 108,84 L 108,114 L 112,114 L 112,84 Z', snomedCode: '44567001' },
  { id: 'left-lung', name: 'Left lung', system: 'respiratory', color: '#FFB74D', d: 'M 78,96 C 70,100 66,118 68,148 C 70,160 78,166 90,162 L 100,140 L 100,108 C 100,98 88,92 78,96 Z', side: 'left', snomedCode: '7771000' },
  { id: 'right-lung', name: 'Right lung', system: 'respiratory', color: '#FFB74D', d: 'M 142,96 C 150,100 154,118 152,148 C 150,160 142,166 130,162 L 120,140 L 120,108 C 120,98 132,92 142,96 Z', side: 'right', snomedCode: '3348006' },
  { id: 'heart', name: 'Heart', system: 'cardiovascular', color: '#E53935', d: 'M 104,118 C 96,116 92,128 96,138 C 100,148 108,156 112,158 C 118,154 124,144 126,134 C 128,124 122,116 114,118 L 110,124 Z', snomedCode: '80891009' },
  { id: 'liver', name: 'Liver', system: 'digestive', color: '#8E5A4E', d: 'M 108,160 C 100,160 94,170 96,178 C 98,184 105,188 115,188 L 148,184 C 154,182 156,174 154,166 C 150,160 140,158 128,158 C 120,158 114,159 108,160 Z', snomedCode: '10200004' },
  { id: 'stomach', name: 'Stomach', system: 'digestive', color: '#81C784', d: 'M 92,170 C 84,172 80,184 84,196 C 90,206 104,208 110,200 C 114,194 114,184 108,176 C 102,170 96,168 92,170 Z', snomedCode: '69695003' },
  { id: 'pancreas', name: 'Pancreas', system: 'digestive', color: '#FFD54F', d: 'M 90,202 C 96,206 116,208 128,204 C 132,202 132,198 126,196 C 110,194 96,196 90,200 C 88,200 88,202 90,202 Z', snomedCode: '15776009' },
  { id: 'spleen', name: 'Spleen', system: 'cardiovascular', color: '#9C27B0', d: 'M 80,180 C 74,182 72,194 78,200 C 84,202 90,198 90,192 C 90,186 86,180 80,180 Z', side: 'left', snomedCode: '78961009' },
  { id: 'left-kidney', name: 'Left kidney', system: 'urinary', color: '#00838F', d: 'M 82,210 C 76,212 72,224 76,234 C 80,242 90,242 92,234 C 94,224 94,214 90,210 C 87,208 84,208 82,210 Z', side: 'left', snomedCode: '18639004' },
  { id: 'right-kidney', name: 'Right kidney', system: 'urinary', color: '#00838F', d: 'M 138,210 C 144,212 148,224 144,234 C 140,242 130,242 128,234 C 126,224 126,214 130,210 C 133,208 136,208 138,210 Z', side: 'right', snomedCode: '9846003' },
  { id: 'small-intestine', name: 'Small intestine', system: 'digestive', color: '#FFAB91', d: 'M 82,220 C 78,232 86,244 96,242 C 106,238 116,246 126,242 C 136,238 142,246 138,256 C 132,264 120,260 108,264 C 96,268 84,262 80,252 C 78,242 80,228 82,220 Z', snomedCode: '303150005' },
  { id: 'colon', name: 'Colon (large intestine)', system: 'digestive', color: '#A1887F', d: 'M 76,212 L 80,260 L 140,260 L 144,212 L 138,212 L 136,254 L 84,254 L 82,212 Z', snomedCode: '71854001' },
  { id: 'appendix', name: 'Appendix', system: 'digestive', color: '#FF7043', d: 'M 86,258 L 84,272 L 90,272 L 90,258 Z', side: 'right', snomedCode: '66754008' },
  { id: 'bladder', name: 'Bladder', system: 'urinary', color: '#26C6DA', d: 'M 110,278 C 100,278 94,290 98,300 C 104,306 116,306 122,300 C 126,290 120,278 110,278 Z', snomedCode: '89837001' },
  { id: 'spine-front', name: 'Spine', system: 'musculoskeletal', color: '#BDBDBD', d: 'M 108,86 L 108,260 L 112,260 L 112,86 Z', snomedCode: '421060004' },
]
