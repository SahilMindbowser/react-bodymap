import type { BodyRegion } from '../types'
import { SYSTEM_LABELS } from '../data/systems'

interface BodyMapTooltipProps {
  region: BodyRegion
  x: number
  y: number
  renderTooltip?: (region: BodyRegion) => React.ReactNode
}

export function BodyMapTooltip({ region, x, y, renderTooltip }: BodyMapTooltipProps) {
  return (
    <div
      className="bodymap__tooltip"
      role="tooltip"
      style={{ left: x, top: y }}
    >
      {renderTooltip ? (
        renderTooltip(region)
      ) : (
        <>
          {region.name}
          <span className="bodymap__tooltip-system">{SYSTEM_LABELS[region.system]}</span>
        </>
      )}
    </div>
  )
}
