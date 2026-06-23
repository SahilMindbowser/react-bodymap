import { useCallback, useState } from 'react'
import { useBodyMap } from '../hooks/useBodyMap'
import type { BodyMapProps, BodyRegion } from '../types'
import { BodyMapSvg } from './BodyMapSvg'
import { BodyMapTooltip } from './BodyMapTooltip'
import './BodyMap.css'

export function BodyMap({
  side = 'front',
  layer = 'external',
  variant = 'schematic',
  selectedRegionId,
  defaultSelectedRegionId,
  onRegionSelect,
  markers = [],
  readOnly = false,
  disabledRegionIds = [],
  onRegionClick,
  onRegionFocus,
  showTooltip = true,
  renderTooltip,
  scale = 1,
  className,
  ariaLabel = 'Clinical body map',
  intensityColors,
}: BodyMapProps) {
  const {
    regions,
    useRealistic,
    selectedRegionId: activeSelectedId,
    selectRegion,
    getRegionFill,
    disabledSet,
    regionRefs,
    focusNextRegion,
  } = useBodyMap({
    side,
    layer,
    variant,
    selectedRegionId,
    defaultSelectedRegionId,
    onRegionSelect,
    markers,
    disabledRegionIds,
    intensityColors,
  })

  const [tooltip, setTooltip] = useState<{
    region: BodyRegion
    x: number
    y: number
  } | null>(null)

  const registerRef = useCallback((id: string, el: SVGPathElement | null) => {
    if (el) {
      regionRefs.current.set(id, el)
    } else {
      regionRefs.current.delete(id)
    }
  }, [regionRefs])

  const handleMouseEnter = useCallback(
    (region: BodyRegion, event: React.MouseEvent<SVGPathElement>) => {
      if (showTooltip) {
        setTooltip({ region, x: event.clientX, y: event.clientY })
      }
    },
    [showTooltip],
  )

  const handleMouseMove = useCallback((event: React.MouseEvent<SVGPathElement>) => {
    setTooltip((prev) => (prev ? { ...prev, x: event.clientX, y: event.clientY } : null))
  }, [])

  const handleMouseLeave = useCallback(() => {
    setTooltip(null)
  }, [])

  const handleKeyDown = useCallback(
    (region: BodyRegion, event: React.KeyboardEvent<SVGPathElement>) => {
      if (readOnly || disabledSet.has(region.id)) return

      switch (event.key) {
        case 'Enter':
        case ' ':
          event.preventDefault()
          selectRegion(region)
          onRegionClick?.(region, event as unknown as React.MouseEvent<SVGPathElement>)
          break
        case 'ArrowDown':
        case 'ArrowRight':
          event.preventDefault()
          focusNextRegion(region.id, 1)
          break
        case 'ArrowUp':
        case 'ArrowLeft':
          event.preventDefault()
          focusNextRegion(region.id, -1)
          break
      }
    },
    [readOnly, disabledSet, selectRegion, onRegionClick, focusNextRegion],
  )

  const containerClass = ['bodymap', className].filter(Boolean).join(' ')

  return (
    <div
      className={containerClass}
      role="group"
      aria-label={ariaLabel}
      style={{ transform: scale !== 1 ? `scale(${scale})` : undefined }}
    >
      <BodyMapSvg
        regions={regions}
        useRealistic={useRealistic}
        isInternal={layer === 'internal'}
        selectedRegionId={activeSelectedId}
        readOnly={readOnly}
        disabledSet={disabledSet}
        getRegionFill={getRegionFill}
        onSelect={selectRegion}
        onRegionClick={onRegionClick}
        onRegionFocus={onRegionFocus}
        onRegionMouseEnter={handleMouseEnter}
        onRegionMouseMove={handleMouseMove}
        onRegionMouseLeave={handleMouseLeave}
        onRegionKeyDown={handleKeyDown}
        registerRef={registerRef}
      />

      {showTooltip && tooltip && (
        <BodyMapTooltip
          region={tooltip.region}
          x={tooltip.x}
          y={tooltip.y}
          renderTooltip={renderTooltip}
        />
      )}
    </div>
  )
}
