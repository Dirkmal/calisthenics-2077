import type { MediaAssetType, MediaProvenance } from './common'

/**
 * The player reads `type` and falls back down the chain (lottie -> video ->
 * image -> annotated text cues) so a missing asset never blocks use. Written
 * instructions on the Exercise remain the source of truth; media only
 * illustrates them.
 */
export interface MediaAsset {
  id: string
  type: MediaAssetType
  /** Path into the app's bundled asset storage (no runtime network fetch). */
  source: string
  /** Shown when no visual can be rendered. */
  fallbackText: string
  provenance: MediaProvenance
}
