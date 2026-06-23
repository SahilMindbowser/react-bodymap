import type { BodyLayer, BodySide, BodyVariant } from '@clinical/react-bodymap'
import { getViewLabel, supportsRealisticVariant } from '@clinical/react-bodymap'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'

export interface ViewState {
  side: BodySide
  layer: BodyLayer
  variant: BodyVariant
}

interface ViewSelectsProps {
  value: ViewState
  onChange: (next: ViewState) => void
  showVariant?: boolean
}

export function ViewSelects({ value, onChange, showVariant = true }: ViewSelectsProps) {
  const realisticAvailable = supportsRealisticVariant(value.side, value.layer)
  const effectiveVariant =
    value.variant === 'realistic' && !realisticAvailable ? 'schematic' : value.variant

  return (
    <div className="grid gap-4 rounded-xl border bg-muted/30 p-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="space-y-2">
        <Label htmlFor="layer-select">Body layer</Label>
        <Select
          value={value.layer}
          onValueChange={(layer) => onChange({ ...value, layer: layer as BodyLayer })}
        >
          <SelectTrigger id="layer-select">
            <SelectValue placeholder="Select layer" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="external">External (skin &amp; muscles)</SelectItem>
            <SelectItem value="internal">Internal (organs)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="side-select">View angle</Label>
        <Select
          value={value.side}
          onValueChange={(side) => onChange({ ...value, side: side as BodySide })}
        >
          <SelectTrigger id="side-select">
            <SelectValue placeholder="Select angle" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="front">Front view</SelectItem>
            <SelectItem value="back">Back view</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {showVariant && (
        <div className="space-y-2">
          <Label htmlFor="variant-select">Diagram style</Label>
          <Select
            value={value.variant}
            onValueChange={(variant) => onChange({ ...value, variant: variant as BodyVariant })}
          >
            <SelectTrigger id="variant-select">
              <SelectValue placeholder="Select style" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="schematic">Schematic (simplified)</SelectItem>
              <SelectItem value="realistic" disabled={!realisticAvailable}>
                Realistic (anatomical)
                {!realisticAvailable ? ' — front external only' : ''}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      <div className="flex flex-col justify-end gap-1">
        <Label>Current view</Label>
        <Badge variant="secondary" className="w-fit">
          {getViewLabel(value.side, value.layer, effectiveVariant)}
        </Badge>
        {value.variant === 'realistic' && !realisticAvailable && (
          <span className="text-muted-foreground text-xs">Using schematic fallback</span>
        )}
      </div>
    </div>
  )
}
