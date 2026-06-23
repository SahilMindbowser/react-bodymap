import { describe, expect, it } from 'vitest'
import { getRegions, supportsRealisticVariant } from './index'

describe('getRegions', () => {
  it('returns external front regions', () => {
    const regions = getRegions({ side: 'front', layer: 'external' })
    expect(regions.length).toBeGreaterThan(15)
    expect(regions.some((r) => r.id === 'chest')).toBe(true)
  })

  it('returns internal organs for front view', () => {
    const regions = getRegions({ side: 'front', layer: 'internal' })
    expect(regions.some((r) => r.id === 'heart')).toBe(true)
    expect(regions.some((r) => r.id === 'uterus')).toBe(false)
  })

  it('returns back external regions', () => {
    const regions = getRegions({ side: 'back', layer: 'external' })
    expect(regions.some((r) => r.id === 'lower-back')).toBe(true)
  })

  it('includes SNOMED codes on regions', () => {
    const regions = getRegions({ side: 'front', layer: 'external' })
    expect(regions.find((r) => r.id === 'head')?.snomedCode).toBe('69536005')
  })
})

describe('supportsRealisticVariant', () => {
  it('supports realistic only for external front', () => {
    expect(supportsRealisticVariant('front', 'external')).toBe(true)
    expect(supportsRealisticVariant('back', 'external')).toBe(false)
    expect(supportsRealisticVariant('front', 'internal')).toBe(false)
  })
})
