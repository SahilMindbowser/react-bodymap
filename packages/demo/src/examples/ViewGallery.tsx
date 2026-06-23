import { useState } from 'react'
import {
  BodyMap,
  getViewLabel,
  supportsRealisticVariant,
  toBodyStructure,
  type BodyLayer,
  type BodyRegion,
  type BodySide,
  type BodyVariant,
} from '@clinical/react-bodymap'
import { BodyMapFrame } from '@/components/BodyMapFrame'
import { ViewSelects, type ViewState } from '@/components/ViewSelects'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'

interface ViewPreset {
  id: string
  side: BodySide
  layer: BodyLayer
  variant: BodyVariant
  title: string
  description: string
}

const PRESETS: ViewPreset[] = [
  {
    id: 'ext-front-realistic',
    side: 'front',
    layer: 'external',
    variant: 'realistic',
    title: 'External · Front · Realistic',
    description: 'Anatomical illustration for patient-facing pain intake.',
  },
  {
    id: 'ext-front-schematic',
    side: 'front',
    layer: 'external',
    variant: 'schematic',
    title: 'External · Front · Schematic',
    description: 'Simplified front body for quick documentation.',
  },
  {
    id: 'ext-back-schematic',
    side: 'back',
    layer: 'external',
    variant: 'schematic',
    title: 'External · Back · Schematic',
    description: 'Posterior view for back pain and wound tracking.',
  },
  {
    id: 'int-front-schematic',
    side: 'front',
    layer: 'internal',
    variant: 'schematic',
    title: 'Internal · Front · Schematic',
    description: 'Organ-level view for abdominal or chest symptoms.',
  },
  {
    id: 'int-back-schematic',
    side: 'back',
    layer: 'internal',
    variant: 'schematic',
    title: 'Internal · Back · Schematic',
    description: 'Spine, kidneys, and posterior organ structures.',
  },
]

function ThumbnailMap(props: {
  side: BodySide
  layer: BodyLayer
  variant: BodyVariant
  ariaLabel: string
}) {
  return (
    <BodyMap
      {...props}
      className="bodymap--thumbnail bodymap--fit"
      showTooltip={false}
      readOnly
    />
  )
}

export function ViewGallery() {
  const [view, setView] = useState<ViewState>({
    side: 'front',
    layer: 'external',
    variant: 'realistic',
  })
  const [selected, setSelected] = useState<BodyRegion | null>(null)
  const [fhirJson, setFhirJson] = useState('')

  const applyPreset = (presetId: string) => {
    const preset = PRESETS.find((p) => p.id === presetId)
    if (!preset) return
    setView({ side: preset.side, layer: preset.layer, variant: preset.variant })
    setSelected(null)
    setFhirJson('')
  }

  const effectiveVariant =
    view.variant === 'realistic' && !supportsRealisticVariant(view.side, view.layer)
      ? 'schematic'
      : view.variant

  const activePresetId =
    PRESETS.find(
      (p) => p.side === view.side && p.layer === view.layer && p.variant === view.variant,
    )?.id ?? ''

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Quick preset</CardTitle>
          <CardDescription>Jump to a common clinical diagram configuration.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-w-md space-y-2">
            <Label htmlFor="preset-select">Diagram preset</Label>
            <Select value={activePresetId || undefined} onValueChange={applyPreset}>
              <SelectTrigger id="preset-select">
                <SelectValue placeholder="Choose a preset view..." />
              </SelectTrigger>
              <SelectContent>
                {PRESETS.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <ViewSelects
        value={view}
        onChange={(v) => {
          setView(v)
          setSelected(null)
          setFhirJson('')
        }}
      />

      <section className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold">Available diagram views</h3>
          <p className="text-muted-foreground text-sm">
            Select a card to load that view in the interactive preview below.
          </p>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {PRESETS.map((preset) => {
            const active =
              view.side === preset.side &&
              view.layer === preset.layer &&
              view.variant === preset.variant

            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card text-left transition-colors ${
                  active
                    ? 'border-primary ring-2 ring-primary/20'
                    : 'hover:border-muted-foreground/30 hover:bg-muted/30'
                }`}
              >
                <div className="p-3 pb-0">
                  <BodyMapFrame variant="thumbnail">
                    <ThumbnailMap
                      side={preset.side}
                      layer={preset.layer}
                      variant={preset.variant}
                      ariaLabel={preset.title}
                    />
                  </BodyMapFrame>
                </div>
                <div className="space-y-1 p-3">
                  <p className="text-xs font-semibold leading-tight">{preset.title}</p>
                  <p className="text-muted-foreground text-[11px] leading-snug">
                    {preset.description}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      <div className="grid min-w-0 gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="min-w-0 overflow-hidden">
          <CardHeader className="border-b pb-4">
            <CardTitle>Interactive preview</CardTitle>
            <CardDescription>
              Click any region to inspect metadata or export as FHIR BodyStructure.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <BodyMapFrame variant="preview">
              <BodyMap
                className="bodymap--fit"
                side={view.side}
                layer={view.layer}
                variant={view.variant}
                selectedRegionId={selected?.id}
                onRegionSelect={(r) => {
                  setSelected(r)
                  setFhirJson('')
                }}
                ariaLabel="Interactive diagram preview"
              />
            </BodyMapFrame>
          </CardContent>
        </Card>

        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Active view</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="secondary">{getViewLabel(view.side, view.layer, effectiveVariant)}</Badge>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Selected region</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {selected ? (
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Name</dt>
                    <dd className="text-right font-medium">{selected.name}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">System</dt>
                    <dd>{selected.system}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">SNOMED</dt>
                    <dd>
                      <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                        {selected.snomedCode ?? 'N/A'}
                      </code>
                    </dd>
                  </div>
                </dl>
              ) : (
                <p className="text-muted-foreground text-sm">Click a region on the diagram.</p>
              )}
              <Button
                variant="outline"
                className="w-full"
                disabled={!selected}
                onClick={() => {
                  if (!selected) return
                  setFhirJson(JSON.stringify(toBodyStructure(selected, 'Patient/demo'), null, 2))
                }}
              >
                Export FHIR BodyStructure
              </Button>
              {fhirJson && (
                <pre className="max-h-48 overflow-auto rounded-lg bg-slate-900 p-3 text-[11px] text-slate-100">
                  {fhirJson}
                </pre>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
