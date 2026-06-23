import { getSnomedDisplay } from '../data/regions'
import type { BodyRegion, FhirBodyStructureDraft } from '../types'

export function toBodyStructure(
  region: BodyRegion,
  patientRef: string,
): FhirBodyStructureDraft {
  const code = region.snomedCode ?? region.id
  const display = region.snomedCode ? getSnomedDisplay(region.snomedCode) : region.name

  return {
    resourceType: 'BodyStructure',
    active: true,
    patient: { reference: patientRef },
    location: {
      coding: [
        {
          system: 'http://snomed.info/sct',
          code,
          display,
        },
      ],
    },
    description: region.name,
  }
}
