import { describe, expect, it } from 'vitest'
import { DEFAULT_INTENSITY_COLORS, getIntensityColor } from '../utils/intensity'

describe('getIntensityColor', () => {
  it('returns color for intensity 1-10', () => {
    expect(getIntensityColor(1)).toBe(DEFAULT_INTENSITY_COLORS[0])
    expect(getIntensityColor(10)).toBe(DEFAULT_INTENSITY_COLORS[9])
  })

  it('clamps out-of-range values', () => {
    expect(getIntensityColor(0)).toBe(DEFAULT_INTENSITY_COLORS[0])
    expect(getIntensityColor(15)).toBe(DEFAULT_INTENSITY_COLORS[9])
  })

  it('uses custom color scale', () => {
    const custom = ['#aaa', '#bbb']
    expect(getIntensityColor(1, custom)).toBe('#aaa')
    expect(getIntensityColor(2, custom)).toBe('#bbb')
  })
})
