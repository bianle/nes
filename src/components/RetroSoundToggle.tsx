import { useEffect, useSyncExternalStore } from 'react'
import { Volume2 } from 'pixelarticons/react/Volume2.js'
import { VolumeX } from 'pixelarticons/react/VolumeX.js'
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
      className={`pixel-ui inline-flex h-8 w-8 shrink-0 items-center justify-center gap-1.5 border-2 text-xs leading-none tracking-wider shadow-[2px_2px_0_var(--gold)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:w-auto sm:justify-start sm:px-2.5 ${
        enabled
          ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent-bg)]'
          : 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]'
      } ${className}`}
    >
      {enabled ? (
        <Volume2 className="size-6 shrink-0" aria-hidden />
      ) : (
        <VolumeX className="size-6 shrink-0" aria-hidden />
      )}
      <span className="hidden sm:inline">8-BIT</span>
    </button>
  )
}
