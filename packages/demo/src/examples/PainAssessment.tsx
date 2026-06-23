import { useCallback, useMemo, useState } from 'react'
import {
  BodyMap,
  SYSTEM_LABELS,
  type BodyMapMarker,
  type BodyRegion,
} from '@clinical/react-bodymap'
import { ViewSelects, type ViewState } from '@/components/ViewSelects'
import { BodyMapFrame } from '@/components/BodyMapFrame'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'

interface PainEntry {
  id: string
  regionId: string
  regionName: string
  system: string
  intensity: number
  snomedCode?: string
}

function severityBadge(intensity: number) {
  if (intensity <= 3) return { label: 'Mild', variant: 'success' as const }
  if (intensity <= 6) return { label: 'Moderate', variant: 'warning' as const }
  return { label: 'Severe', variant: 'destructive' as const }
}

export function PainAssessment() {
  const [view, setView] = useState<ViewState>({
    side: 'front',
    layer: 'external',
    variant: 'realistic',
  })
  const [selectedRegion, setSelectedRegion] = useState<BodyRegion | null>(null)
  const [intensity, setIntensity] = useState([6])
  const [entries, setEntries] = useState<PainEntry[]>([])

  const markers: BodyMapMarker[] = useMemo(
    () =>
      entries.map((e) => ({
        regionId: e.regionId,
        intensity: e.intensity,
        label: e.regionName,
      })),
    [entries],
  )

  const saveEntry = useCallback(() => {
    if (!selectedRegion) return
    const level = intensity[0]
    setEntries((prev) => {
      const filtered = prev.filter((e) => e.regionId !== selectedRegion.id)
      return [
        ...filtered,
        {
          id: `${selectedRegion.id}-${Date.now()}`,
          regionId: selectedRegion.id,
          regionName: selectedRegion.name,
          system: SYSTEM_LABELS[selectedRegion.system],
          intensity: level,
          snomedCode: selectedRegion.snomedCode,
        },
      ]
    })
  }, [selectedRegion, intensity])

  const severity = severityBadge(intensity[0])

  return (
    <div className="space-y-6">
      <ViewSelects value={view} onChange={setView} />

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="overflow-hidden">
          <CardHeader className="border-b pb-4">
            <CardTitle>Body diagram</CardTitle>
            <CardDescription>
              Click a region where the patient reports pain. Highlighted areas show saved findings.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <BodyMapFrame variant="preview">
              <BodyMap
                className="bodymap--fit"
                side={view.side}
                layer={view.layer}
                variant={view.variant}
                markers={markers}
                selectedRegionId={selectedRegion?.id}
                onRegionSelect={setSelectedRegion}
                ariaLabel="Pain assessment body map"
              />
            </BodyMapFrame>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">1. Selected location</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedRegion ? (
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Region</dt>
                    <dd className="font-medium text-right">{selectedRegion.name}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">System</dt>
                    <dd>{SYSTEM_LABELS[selectedRegion.system]}</dd>
                  </div>
                  {selectedRegion.snomedCode && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">SNOMED</dt>
                      <dd>
                        <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                          {selectedRegion.snomedCode}
                        </code>
                      </dd>
                    </div>
                  )}
                </dl>
              ) : (
                <p className="text-muted-foreground text-sm">Select a region on the diagram.</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">2. Pain severity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Pain score</Label>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold">{intensity[0]}/10</span>
                  <Badge variant={severity.variant}>{severity.label}</Badge>
                </div>
              </div>
              <Slider
                min={1}
                max={10}
                step={1}
                value={intensity}
                onValueChange={setIntensity}
                aria-label="Pain severity"
              />
              <div className="text-muted-foreground flex justify-between text-xs">
                <span>1 — Mild</span>
                <span>10 — Worst</span>
              </div>
              <Button className="w-full" onClick={saveEntry} disabled={!selectedRegion}>
                Save to report
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">3. Pain report ({entries.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {entries.length === 0 ? (
                <p className="text-muted-foreground text-sm">No locations recorded yet.</p>
              ) : (
                <ul className="divide-y">
                  {entries.map((entry) => {
                    const badge = severityBadge(entry.intensity)
                    return (
                      <li key={entry.id} className="flex items-start justify-between gap-3 py-3 first:pt-0">
                        <div>
                          <p className="text-sm font-medium">{entry.regionName}</p>
                          <p className="text-muted-foreground text-xs">
                            {entry.system} · {entry.intensity}/10
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <Badge variant={badge.variant}>{badge.label}</Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive h-7 px-2 text-xs"
                            onClick={() => setEntries((p) => p.filter((e) => e.id !== entry.id))}
                          >
                            Remove
                          </Button>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
