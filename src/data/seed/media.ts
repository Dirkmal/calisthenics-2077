import type { MediaAsset } from '../../types'

/**
 * Proves the MediaAsset fallback pattern with real content: two looping,
 * transparent SVG schematics (CSS-animated, composited over the dark HUD
 * exactly like the design spec's pose-clip stage). Every other exercise has
 * no mediaAssetId and falls through to the text-instructions placeholder —
 * that fallback path is the default, this is the exception proving it works
 * when an asset does exist.
 */
export const mediaAssets: MediaAsset[] = [
  {
    id: 'media-planche-lean',
    type: 'image',
    source: '/media/planche-lean.svg',
    fallbackText: 'Schematic side view of a forward lean pivoting over the hands.',
    provenance: 'illustrative-only',
  },
  {
    id: 'media-support-hold',
    type: 'image',
    source: '/media/support-hold.svg',
    fallbackText: 'Schematic side view of a straight-arm support hold.',
    provenance: 'illustrative-only',
  },
]
