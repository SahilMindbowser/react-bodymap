import { describe, expect, it } from 'vitest'
import { getRegions } from '../data/regions'
import { toBodyStructure } from '../utils/fhir'

describe('toBodyStructure', () => {
  it('creates FHIR BodyStructure draft with SNOMED coding', () => {
    const region = getRegions({ side: 'front', layer: 'external' }).find(
      (r) => r.id === 'head',
    )!

    const result = toBodyStructure(region, 'Patient/123')

    expect(result.resourceType).toBe('BodyStructure')
    expect(result.patient.reference).toBe('Patient/123')
    expect(result.location.coding[0].system).toBe('http://snomed.info/sct')
    expect(result.location.coding[0].code).toBe('69536005')
    expect(result.description).toBe('Head / Face')
  })
})
