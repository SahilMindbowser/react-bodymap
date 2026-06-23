import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { getRegions, supportsRealisticVariant } from '../data/regions'
import type { BodyMapMarker, BodyMapProps, BodyRegion } from '../types'
import { getIntensityColor } from '../utils/intensity'

export interface UseBodyMapOptions {
  side: NonNullable<BodyMapProps['side']>
  layer: NonNullable<BodyMapProps['layer']>
  variant: NonNullable<BodyMapProps['variant']>
  selectedRegionId?: string
  defaultSelectedRegionId?: string
  onRegionSelect?: (region: BodyRegion) => void
  markers?: BodyMapMarker[]
  disabledRegionIds?: string[]
  intensityColors?: string[]
}

export function useBodyMap({
  side,
  layer,
  variant,
  selectedRegionId: controlledSelectedId,
  defaultSelectedRegionId,
  onRegionSelect,
  markers = [],
  disabledRegionIds = [],
  intensityColors,
}: UseBodyMapOptions) {
  const [uncontrolledSelectedId, setUncontrolledSelectedId] = useState<string | undefined>(
    defaultSelectedRegionId,
  )

  const selectedRegionId =
    controlledSelectedId !== undefined ? controlledSelectedId : uncontrolledSelectedId

  const regions = useMemo(() => getRegions({ side, layer }), [side, layer])

  const effectiveVariant = useMemo(() => {
    if (variant === 'realistic' && !supportsRealisticVariant(side, layer)) {
      return 'schematic'
    }
    return variant
  }, [variant, side, layer])

  const useRealistic = effectiveVariant === 'realistic'

  const markerMap = useMemo(() => {
    const map = new Map<string, BodyMapMarker>()
    for (const marker of markers) {
      map.set(marker.regionId, marker)
    }
    return map
  }, [markers])

  const disabledSet = useMemo(() => new Set(disabledRegionIds), [disabledRegionIds])

  const selectRegion = useCallback(
    (region: BodyRegion) => {
      if (disabledSet.has(region.id)) return
      if (controlledSelectedId === undefined) {
        setUncontrolledSelectedId(region.id)
      }
      onRegionSelect?.(region)
    },
    [controlledSelectedId, disabledSet, onRegionSelect],
  )

  const getRegionFill = useCallback(
    (region: BodyRegion): string => {
      const marker = markerMap.get(region.id)
      if (marker?.color) return marker.color
      if (marker?.intensity !== undefined) {
        return getIntensityColor(marker.intensity, intensityColors)
      }
      return region.color
    },
    [markerMap, intensityColors],
  )

  const regionRefs = useRef<Map<string, SVGPathElement>>(new Map())

  const focusRegion = useCallback((regionId: string) => {
    regionRefs.current.get(regionId)?.focus()
  }, [])

  const focusNextRegion = useCallback(
    (currentId: string, direction: 1 | -1) => {
      const index = regions.findIndex((r) => r.id === currentId)
      if (index === -1) return
      const nextIndex = (index + direction + regions.length) % regions.length
      const next = regions[nextIndex]
      if (next) focusRegion(next.id)
    },
    [regions, focusRegion],
  )

  useEffect(() => {
    regionRefs.current.clear()
  }, [regions])

  return {
    regions,
    effectiveVariant,
    useRealistic,
    selectedRegionId,
    selectRegion,
    getRegionFill,
    markerMap,
    disabledSet,
    regionRefs,
    focusNextRegion,
  }
}
