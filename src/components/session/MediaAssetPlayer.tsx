import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import type { MediaAsset } from '../../types'

function FallbackPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center">
      <p className="font-mono text-[10px] uppercase tracking-[.2em] text-text-muted">{label}</p>
      <p className="font-mono text-[11px] text-text-disabled">
        No animation clip yet — switch to Description for full instructions.
      </p>
    </div>
  )
}

const provenanceLabels: Record<MediaAsset['provenance'], string | null> = {
  'verified-demonstration': null,
  'licensed-clip': 'Licensed clip',
  'illustrative-only': 'Illustrative only',
}

/**
 * Renders whichever media the exercise actually has, falling back down the
 * chain (lottie -> video -> image/gif -> text placeholder) so a missing
 * asset never blocks the session. The written instructions remain the
 * source of truth; this only ever illustrates them.
 */
export function MediaAssetPlayer({ asset, fallbackLabel }: { asset: MediaAsset | undefined; fallbackLabel: string }) {
  if (!asset) return <FallbackPlaceholder label={fallbackLabel} />

  const provenanceLabel = provenanceLabels[asset.provenance]

  let content: React.ReactNode
  switch (asset.type) {
    case 'lottie':
      content = <DotLottieReact src={asset.source} loop autoplay className="h-full w-full" />
      break
    case 'video':
      content = (
        <video
          src={asset.source}
          loop
          autoPlay
          muted
          playsInline
          className="h-full w-full object-contain"
          aria-label={asset.fallbackText}
        />
      )
      break
    case 'image':
    case 'gif':
      content = <img src={asset.source} alt={asset.fallbackText} className="h-full w-full object-contain" />
      break
    default:
      content = <FallbackPlaceholder label={fallbackLabel} />
  }

  return (
    <div className="relative h-full w-full">
      {content}
      {provenanceLabel && (
        <span className="absolute right-2 top-2 rounded-[2px] border border-border-dim bg-base/80 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[.12em] text-text-disabled">
          {provenanceLabel}
        </span>
      )}
    </div>
  )
}
