export function getPostItColor(postId: string) {
  const pastelPalette = [
    { bg: 'bg-yellow-100', border: 'border-yellow-200' },
    { bg: 'bg-sky-100', border: 'border-sky-200' },
    { bg: 'bg-emerald-100', border: 'border-emerald-200' },
    { bg: 'bg-pink-100', border: 'border-pink-200' },
    { bg: 'bg-orange-100', border: 'border-orange-200' },
  ]

  const hash = Array.from(postId).reduce((acc, char) => acc * 31 + char.charCodeAt(0), 0)
  const paletteIndex = Math.abs(hash) % pastelPalette.length
  const color = pastelPalette[paletteIndex]

  return `${color.bg} ${color.border} text-slate-950`
}
