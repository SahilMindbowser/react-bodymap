import { BodyMap, type BodyMapMarker } from '@clinical/react-bodymap'
import { BodyMapFrame } from '@/components/BodyMapFrame'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const PATIENT = {
  name: 'John Doe',
  age: 58,
  mrn: 'MRN-004821',
  visitDate: '2026-05-28',
  complaint: 'Chronic lower back and joint pain',
}

const FINDINGS: BodyMapMarker[] = [
  { regionId: 'lower-back', intensity: 8, label: 'Lower back — constant ache' },
  { regionId: 'glute-l', intensity: 5, label: 'Left glute — stiffness' },
  { regionId: 'knee-l-back', intensity: 4, label: 'Left knee — intermittent' },
  { regionId: 'shoulder-r-back', intensity: 3, label: 'Right shoulder — mild' },
]

function severityBadge(intensity: number) {
  if (intensity <= 3) return { label: 'Mild', variant: 'success' as const }
  if (intensity <= 6) return { label: 'Moderate', variant: 'warning' as const }
  return { label: 'Severe', variant: 'destructive' as const }
}

export function PatientChart() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <Card className="overflow-hidden">
        <CardHeader className="border-b pb-4">
          <CardTitle>Documented findings</CardTitle>
          <CardDescription>
            Read-only chart view — back external schematic. Findings from visit on {PATIENT.visitDate}.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <BodyMapFrame variant="preview">
            <BodyMap
              className="bodymap--fit"
              side="back"
              layer="external"
              variant="schematic"
              markers={FINDINGS}
              readOnly
              ariaLabel="Patient pain findings"
            />
          </BodyMapFrame>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Patient details</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Name</dt>
                <dd className="font-medium">{PATIENT.name}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Age</dt>
                <dd>{PATIENT.age} years</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">MRN</dt>
                <dd>
                  <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{PATIENT.mrn}</code>
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Visit</dt>
                <dd>{PATIENT.visitDate}</dd>
              </div>
              <div className="border-t pt-2">
                <dt className="text-muted-foreground mb-1">Chief complaint</dt>
                <dd>{PATIENT.complaint}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Pain locations ({FINDINGS.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y">
              {FINDINGS.map((f) => {
                const badge = severityBadge(f.intensity!)
                return (
                  <li key={f.regionId} className="flex items-center justify-between gap-3 py-3 first:pt-0">
                    <div>
                      <p className="text-sm font-medium">{f.label}</p>
                      <p className="text-muted-foreground text-xs">{f.intensity}/10</p>
                    </div>
                    <Badge variant={badge.variant}>{badge.label}</Badge>
                  </li>
                )
              })}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <Badge variant="outline">Back · External · Schematic</Badge>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
