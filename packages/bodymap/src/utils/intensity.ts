const DEFAULT_INTENSITY_COLORS = [
  '#FFF9C4',
  '#FFF176',
  '#FFEE58',
  '#FFEB3B',
  '#FFD54F',
  '#FFC107',
  '#FFB300',
  '#FF9800',
  '#FF5722',
  '#F44336',
]

export function getIntensityColor(intensity: number, colors = DEFAULT_INTENSITY_COLORS): string {
  const clamped = Math.max(1, Math.min(10, Math.round(intensity)))
  return colors[clamped - 1] ?? colors[colors.length - 1]
}

export { DEFAULT_INTENSITY_COLORS }
