import { Volume2, VolumeX } from 'lucide-react'
import { useEffect, useSyncExternalStore } from 'react'
import {
  getRetroSoundEnabled,
  initRetroSound,
  setRetroSoundEnabled,
  subscribeRetroSound,
} from '../lib/retroSound'

export default function RetroSoundToggle({
  className = '',
}: {
  className?: string
}) {
  const enabled = useSyncExternalStore(
    subscribeRetroSound,
    getRetroSoundEnabled,
    getRetroSoundEnabled,
  )

  useEffect(() => {
    initRetroSound()
  }, [])

  const label = enabled ? '关闭 8-bit 音效' : '开启 8-bit 音效'

  return (
    <button
      type="button"
      data-retro-sound-toggle
      aria-pressed={enabled}
      aria-label={label}
      title={label}
      onClick={() => setRetroSoundEnabled(!enabled)}
      className={`inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[10px] font-semibold leading-none tracking-wider transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
        enabled
          ? 'bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent-bg)]'
          : 'bg-[var(--surface-2)] text-[var(--text-muted)] hover:text-[var(--accent)]'
      } ${className}`}
    >
      {enabled ? (
        <Volume2 className="size-3 shrink-0" strokeWidth={2} aria-hidden />
      ) : (
        <VolumeX className="size-3 shrink-0" strokeWidth={2} aria-hidden />
      )}
      <span className="hidden sm:inline">8-BIT</span>
    </button>
  )
}
