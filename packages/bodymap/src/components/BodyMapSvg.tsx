import { SILHOUETTE_FRONT, VIEWBOX } from '../types'
import type { BodyRegion } from '../types'
import { BodyMapRegion } from './BodyMapRegion'
import bodyFigureUrl from '../../assets/body-figure.svg'

interface BodyMapSvgProps {
  regions: BodyRegion[]
  useRealistic: boolean
  isInternal: boolean
  selectedRegionId?: string
  readOnly: boolean
  disabledSet: Set<string>
  getRegionFill: (region: BodyRegion) => string
  onSelect: (region: BodyRegion) => void
  onRegionClick?: (region: BodyRegion, event: React.MouseEvent<SVGPathElement>) => void
  onRegionFocus?: (region: BodyRegion) => void
  onRegionMouseEnter: (region: BodyRegion, event: React.MouseEvent<SVGPathElement>) => void
  onRegionMouseMove: (event: React.MouseEvent<SVGPathElement>) => void
  onRegionMouseLeave: () => void
  onRegionKeyDown: (region: BodyRegion, event: React.KeyboardEvent<SVGPathElement>) => void
  registerRef: (id: string, el: SVGPathElement | null) => void
}

export function BodyMapSvg({
  regions,
  useRealistic,
  isInternal,
  selectedRegionId,
  readOnly,
  disabledSet,
  getRegionFill,
  onSelect,
  onRegionClick,
  onRegionFocus,
  onRegionMouseEnter,
  onRegionMouseMove,
  onRegionMouseLeave,
  onRegionKeyDown,
  registerRef,
}: BodyMapSvgProps) {
  return (
    <svg className="bodymap__svg" viewBox={VIEWBOX} aria-hidden={false}>
      {useRealistic && (
        <image
          className="bodymap__figure"
          href={bodyFigureUrl}
          x={48.5}
          y={8}
          width={123}
          height={457}
          preserveAspectRatio="xMidYMid meet"
        />
      )}

      {isInternal && !useRealistic && (
        <path className="bodymap__ghost" d={SILHOUETTE_FRONT} />
      )}

      {regions.map((region, index) => (
        <BodyMapRegion
          key={region.id}
          region={region}
          fill={getRegionFill(region)}
          isSelected={selectedRegionId === region.id}
          isDisabled={disabledSet.has(region.id)}
          readOnly={readOnly}
          isHitRegion={useRealistic}
          isInternal={isInternal}
          tabIndex={index === 0 ? 0 : -1}
          onSelect={onSelect}
          onClick={onRegionClick}
          onFocus={onRegionFocus}
          onMouseEnter={onRegionMouseEnter}
          onMouseMove={onRegionMouseMove}
          onMouseLeave={onRegionMouseLeave}
          onKeyDown={onRegionKeyDown}
          registerRef={registerRef}
        />
      ))}
    </svg>
  )
}
