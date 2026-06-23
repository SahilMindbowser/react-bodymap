import type { BodySystem } from '../types'

export const SYSTEM_COLORS: Record<BodySystem, string> = {
  neurological: '#1976D2',
  respiratory: '#F57C00',
  cardiovascular: '#D32F2F',
  digestive: '#689F38',
  urinary: '#0097A7',
  endocrine: '#7B1FA2',
  musculoskeletal: '#455A64',
  reproductive: '#C2185B',
}

export const SYSTEM_LABELS: Record<BodySystem, string> = {
  neurological: 'Neurological',
  respiratory: 'Respiratory',
  cardiovascular: 'Cardiovascular',
  digestive: 'Digestive',
  urinary: 'Urinary',
  endocrine: 'Endocrine',
  musculoskeletal: 'Musculoskeletal',
  reproductive: 'Reproductive',
}
