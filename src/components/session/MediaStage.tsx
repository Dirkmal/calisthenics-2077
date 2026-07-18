import type { Exercise, MediaAsset } from '../../types'
import type { PoseMode } from '../../store/sessionPlayerStore'
import { MediaAssetPlayer } from './MediaAssetPlayer'

export function MediaStage({
  mode,
  exercise,
  asset,
}: {
  mode: PoseMode
  exercise: Exercise
  asset: MediaAsset | undefined
}) {
  if (mode === 'text') {
    return (
      <div className="absolute inset-0 overflow-y-auto bg-[#0E0F12] px-4 pb-[100px] pt-4">
        <p className="font-mono text-[10px] uppercase tracking-[.2em] text-primary">How To Hold It</p>
        <p className="mt-2 whitespace-pre-line font-mono text-[13px] leading-relaxed text-text-primary">
          {exercise.instructions}
        </p>
      </div>
    )
  }

  return (
    <div className="scanline absolute inset-0">
      <MediaAssetPlayer asset={asset} fallbackLabel={exercise.name} />
    </div>
  )
}
