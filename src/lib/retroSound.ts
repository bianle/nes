const STORAGE_KEY = 'nes-8bit-sound'

const listeners = new Set<() => void>()

function readEnabled(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== '0'
  } catch {
    return true
  }
}

let enabled = readEnabled()
let initialized = false
let audioCtx: AudioContext | null = null

function emit() {
  listeners.forEach((fn) => fn())
}

export function subscribeRetroSound(fn: () => void): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function getRetroSoundEnabled(): boolean {
  return enabled
}

export function setRetroSoundEnabled(value: boolean): void {
  enabled = value
  try {
    localStorage.setItem(STORAGE_KEY, value ? '1' : '0')
  } catch {
    /* ignore */
  }
  emit()
}

function ensureAudioContext(): AudioContext | null {
  const Ctor =
    window.AudioContext ??
    (window as typeof window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  if (!Ctor) return null
  if (!audioCtx) audioCtx = new Ctor()
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

function tone(
  ctx: AudioContext,
  freq: number,
  start: number,
  duration: number,
  volume = 0.035,
) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'square'
  osc.frequency.setValueAtTime(freq, start)
  gain.gain.setValueAtTime(volume, start)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(start)
  osc.stop(start + duration + 0.02)
}

/** 播放一段短促的 8-bit 提示音（需由用户手势触发） */
export function playRetroBlip(): void {
  if (!enabled) return
  const ctx = ensureAudioContext()
  if (!ctx) return
  const now = ctx.currentTime
  tone(ctx, 660, now, 0.055)
  tone(ctx, 880, now + 0.045, 0.07)
}

export function initRetroSound(): void {
  if (initialized) return
  initialized = true
  document.addEventListener(
    'click',
    (event) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const el = target.closest('a,button')
      if (!el) return
      if (el.closest('[data-retro-sound-toggle]')) return
      if ((el as HTMLButtonElement).disabled) return
      if (el.getAttribute('aria-disabled') === 'true') return
      playRetroBlip()
    },
    true,
  )
}
