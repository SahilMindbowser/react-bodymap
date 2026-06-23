import { useCallback } from 'react'
import type { BodyRegion } from '../types'

interface BodyMapRegionProps {
  region: BodyRegion
  fill: string
  isSelected: boolean
  isDisabled: boolean
  readOnly: boolean
  isHitRegion: boolean
  isInternal: boolean
  tabIndex: number
  onSelect: (region: BodyRegion) => void
  onClick?: (region: BodyRegion, event: React.MouseEvent<SVGPathElement>) => void
  onFocus?: (region: BodyRegion) => void
  onMouseEnter: (region: BodyRegion, event: React.MouseEvent<SVGPathElement>) => void
  onMouseMove: (event: React.MouseEvent<SVGPathElement>) => void
  onMouseLeave: () => void
  onKeyDown: (region: BodyRegion, event: React.KeyboardEvent<SVGPathElement>) => void
  registerRef: (id: string, el: SVGPathElement | null) => void
}

export function BodyMapRegion({
  region,
  fill,
  isSelected,
  isDisabled,
  readOnly,
  isHitRegion,
  isInternal,
  tabIndex,
  onSelect,
  onClick,
  onFocus,
  onMouseEnter,
  onMouseMove,
  onMouseLeave,
  onKeyDown,
  registerRef,
}: BodyMapRegionProps) {
  const classNames = [
    'bodymap__region',
    isSelected && 'bodymap__region--selected',
    isDisabled && 'bodymap__region--disabled',
    readOnly && 'bodymap__region--readonly',
    isHitRegion && 'bodymap__region--hit',
    isInternal && 'bodymap__region--internal',
  ]
    .filter(Boolean)
    .join(' ')

  const handleClick = useCallback(
    (event: React.MouseEvent<SVGPathElement>) => {
      if (isDisabled || readOnly) return
      onSelect(region)
      onClick?.(region, event)
    },
    [isDisabled, readOnly, onSelect, onClick, region],
  )

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<SVGPathElement>) => {
      onKeyDown(region, event)
    },
    [onKeyDown, region],
  )

  return (
    <path
      ref={(el) => registerRef(region.id, el)}
      id={`bodymap-region-${region.id}`}
      d={region.d}
      fill={fill}
      className={classNames}
      role="button"
      tabIndex={isDisabled ? -1 : tabIndex}
      aria-label={region.name}
      aria-pressed={isSelected}
      aria-disabled={isDisabled || readOnly}
      onClick={handleClick}
      onFocus={() => onFocus?.(region)}
      onMouseEnter={(e) => onMouseEnter(region, e)}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onKeyDown={handleKeyDown}
    />
  )
}
