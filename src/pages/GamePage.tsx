import {
  ArrowLeft,
  ArrowRight,
  Check,
  Keyboard,
  Maximize,
  RotateCcw,
  X,
} from 'lucide-react'
import {
  useEffect,
  useId,
  useRef,
  useState,
  type Dispatch,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type SetStateAction,
} from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import type { Browser } from 'jsnes'
import { PixelCartridgeLoader, PixelStar } from '../components/PixelArt'
import { RomCoverThumb } from '../components/RomCoverThumb'
import { getRomById, roms } from '../data/roms'
import {
  assignBinding,
  BTN,
  DEFAULT_STRUCTURED,
  keyCodeToLabel,
  loadStructuredBindings,
  PAD_ACTION_LABELS,
  saveStructuredBindings,
  structuredToFlat,
  type PadAction,
  type StructuredBindings,
} from '../lib/nesKeyboardBindings'

const ACTION_TO_BTN: Record<PadAction, number> = {
  up: BTN.UP,
  down: BTN.DOWN,
  left: BTN.LEFT,
  right: BTN.RIGHT,
  a: BTN.A,
  b: BTN.B,
  select: BTN.SEL,
  start: BTN.START,
}

function PlayerPadDiagram({
  player,
  bindings,
  keyListen,
  setKeyListen,
}: {
  player: 1 | 2
  bindings: StructuredBindings
  keyListen: { player: 1 | 2; action: PadAction } | null
  setKeyListen: Dispatch<
    SetStateAction<{ player: 1 | 2; action: PadAction } | null>
  >
}) {
  const b = player === 1 ? bindings.p1 : bindings.p2
  const listen = (a: PadAction) =>
    keyListen?.player === player && keyListen.action === a

  const listeningClass = 'key-bind-listening'

  const padKeyButton = (action: PadAction, className: string) => {
    const is = listen(action)
    return (
      <button
        type="button"
        className={`${className} cursor-pointer transition-shadow hover:bg-[var(--bg)] focus-visible:outline-none ${is ? listeningClass : ''}`}
        aria-pressed={is}
        aria-label={
          is
            ? `${player}P ${PAD_ACTION_LABELS[action]}，等待新键`
            : `${player}P ${PAD_ACTION_LABELS[action]}，当前 ${keyCodeToLabel(b[action])}，点击更改`
        }
        onClick={() => setKeyListen({ player, action })}
      >
        {is ? (
          <span className="block min-h-[1em] min-w-[0.5em]" aria-hidden />
        ) : (
          keyCodeToLabel(b[action])
        )}
      </button>
    )
  }

  return (
    <div
      className="arcade-panel flex flex-wrap items-end justify-center gap-5  px-4 py-5 sm:gap-8"
      role="group"
      aria-label={`${player}P 键位示意图，点击格子修改键位`}
    >
      <div className="size-[7.25rem] shrink-0">
        <div className="grid h-full w-full grid-cols-3 grid-rows-3 gap-1 [grid-template-columns:repeat(3,2.25rem)] [grid-template-rows:repeat(3,2.25rem)]">
          {padKeyButton(
            'up',
            'col-start-2 row-start-1 arcade-key flex items-center justify-center border-2 border-[var(--accent-border)] bg-[var(--surface)] px-0 text-center text-xs font-semibold leading-none tracking-tighter text-[var(--text-h)]',
          )}
          {padKeyButton(
            'left',
            'col-start-1 row-start-2 arcade-key flex items-center justify-center border-2 border-[var(--accent-border)] bg-[var(--surface)] px-0 text-center text-xs font-semibold leading-none tracking-tighter text-[var(--text-h)]',
          )}
          {padKeyButton(
            'right',
            'col-start-3 row-start-2 arcade-key flex items-center justify-center border-2 border-[var(--accent-border)] bg-[var(--surface)] px-0 text-center text-xs font-semibold leading-none tracking-tighter text-[var(--text-h)]',
          )}
          {padKeyButton(
            'down',
            'col-start-2 row-start-3 arcade-key flex items-center justify-center border-2 border-[var(--accent-border)] bg-[var(--surface)] px-0 text-center text-xs font-semibold leading-none tracking-tighter text-[var(--text-h)]',
          )}
        </div>
      </div>
      <div className="flex shrink-0 items-end gap-2 sm:gap-3">
        <button
          type="button"
          className={`arcade-key flex h-11 min-w-[4.25rem] max-w-[5rem] cursor-pointer flex-col items-center justify-center border-2 border-[var(--accent-border)] bg-[var(--surface)] px-1 py-1 transition-all hover:bg-[var(--bg)] focus-visible:outline-none ${listen('select') ? listeningClass : ''}`}
          aria-pressed={listen('select')}
          aria-label={
            listen('select')
              ? `${player}P Select，等待新键`
              : `${player}P Select，当前 ${keyCodeToLabel(b.select)}，点击更改`
          }
          onClick={() => setKeyListen({ player, action: 'select' })}
        >
          {listen('select') ? (
            <span
              className="max-w-full min-h-[1em] text-center text-xs font-bold leading-tight tracking-tight "
              aria-hidden
            />
          ) : (
            <span className="max-w-full text-center text-xs font-bold leading-tight tracking-tight text-[var(--text-h)] ">
              {keyCodeToLabel(b.select)}
            </span>
          )}
          <span className="text-xs leading-tight text-[var(--text-muted)]">
            Select
          </span>
        </button>
        <button
          type="button"
          className={`arcade-key flex h-11 min-w-[4.25rem] max-w-[5rem] cursor-pointer flex-col items-center justify-center border-2 border-[var(--accent-border)] bg-[var(--surface)] px-1 py-1 transition-all hover:bg-[var(--bg)] focus-visible:outline-none ${listen('start') ? listeningClass : ''}`}
          aria-pressed={listen('start')}
          aria-label={
            listen('start')
              ? `${player}P Start，等待新键`
              : `${player}P Start，当前 ${keyCodeToLabel(b.start)}，点击更改`
          }
          onClick={() => setKeyListen({ player, action: 'start' })}
        >
          {listen('start') ? (
            <span
              className="max-w-full min-h-[1em] text-center text-xs font-bold leading-tight tracking-tight "
              aria-hidden
            />
          ) : (
            <span className="max-w-full text-center text-xs font-bold leading-tight tracking-tight text-[var(--text-h)] ">
              {keyCodeToLabel(b.start)}
            </span>
          )}
          <span className="text-xs leading-tight text-[var(--text-muted)]">
            Start
          </span>
        </button>
      </div>
      <div className="flex shrink-0 items-center gap-3 sm:gap-4">
        {player === 1 ? (
          <>
            <button
              type="button"
              className={`arcade-key flex h-14 w-14 shrink-0 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-[var(--accent-border)] bg-[var(--surface)] px-1 py-1 transition-all hover:bg-[var(--bg)] focus-visible:outline-none ${listen('a') ? listeningClass : ''}`}
              aria-pressed={listen('a')}
              aria-label={
                listen('a')
                  ? '1P A 键，等待新键'
                  : `1P A 键，当前 ${keyCodeToLabel(b.a)}，点击更改`
              }
              onClick={() => setKeyListen({ player, action: 'a' })}
            >
              {listen('a') ? (
                <span
                  className="max-w-full min-h-[1em] text-center text-xs font-bold leading-tight tracking-tight "
                  aria-hidden
                />
              ) : (
                <span className="max-w-full text-center text-xs font-bold leading-tight tracking-tight text-[var(--text-h)] ">
                  {keyCodeToLabel(b.a)}
                </span>
              )}
              <span className="text-xs leading-tight text-[var(--text-muted)]">
                A
              </span>
            </button>
            <button
              type="button"
              className={`arcade-key flex h-14 w-14 shrink-0 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-[var(--accent-border)] bg-[var(--surface)] px-1 py-1 transition-all hover:bg-[var(--bg)] focus-visible:outline-none ${listen('b') ? listeningClass : ''}`}
              aria-pressed={listen('b')}
              aria-label={
                listen('b')
                  ? '1P B 键，等待新键'
                  : `1P B 键，当前 ${keyCodeToLabel(b.b)}，点击更改`
              }
              onClick={() => setKeyListen({ player, action: 'b' })}
            >
              {listen('b') ? (
                <span
                  className="max-w-full min-h-[1em] text-center text-xs font-bold leading-tight tracking-tight "
                  aria-hidden
                />
              ) : (
                <span className="max-w-full text-center text-xs font-bold leading-tight tracking-tight text-[var(--text-h)] ">
                  {keyCodeToLabel(b.b)}
                </span>
              )}
              <span className="text-xs leading-tight text-[var(--text-muted)]">
                B
              </span>
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className={`arcade-key flex h-14 w-14 shrink-0 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-[var(--accent-border)] bg-[var(--surface)] px-1 py-1 transition-all hover:bg-[var(--bg)] focus-visible:outline-none ${listen('b') ? listeningClass : ''}`}
              aria-pressed={listen('b')}
              aria-label={
                listen('b')
                  ? '2P B 键，等待新键'
                  : `2P B 键，当前 ${keyCodeToLabel(b.b)}，点击更改`
              }
              onClick={() => setKeyListen({ player, action: 'b' })}
            >
              {listen('b') ? (
                <span
                  className="max-w-full min-h-[1em] text-center text-xs font-bold leading-tight tracking-tight "
                  aria-hidden
                />
              ) : (
                <span className="max-w-full text-center text-xs font-bold leading-tight tracking-tight text-[var(--text-h)] ">
                  {keyCodeToLabel(b.b)}
                </span>
              )}
              <span className="text-xs leading-tight text-[var(--text-muted)]">
                B
              </span>
            </button>
            <button
              type="button"
              className={`arcade-key flex h-14 w-14 shrink-0 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-[var(--accent-border)] bg-[var(--surface)] px-1 py-1 transition-all hover:bg-[var(--bg)] focus-visible:outline-none ${listen('a') ? listeningClass : ''}`}
              aria-pressed={listen('a')}
              aria-label={
                listen('a')
                  ? '2P A 键，等待新键'
                  : `2P A 键，当前 ${keyCodeToLabel(b.a)}，点击更改`
              }
              onClick={() => setKeyListen({ player, action: 'a' })}
            >
              {listen('a') ? (
                <span
                  className="max-w-full min-h-[1em] text-center text-xs font-bold leading-tight tracking-tight "
                  aria-hidden
                />
              ) : (
                <span className="max-w-full text-center text-xs font-bold leading-tight tracking-tight text-[var(--text-h)] ">
                  {keyCodeToLabel(b.a)}
                </span>
              )}
              <span className="text-xs leading-tight text-[var(--text-muted)]">
                A
              </span>
            </button>
          </>
        )}
      </div>
    </div>
  )
}

function PlayerPadPreview({
  label,
  b,
}: {
  label: string
  b: StructuredBindings['p1']
}) {
  const keyBox =
    'keycap-static flex items-center justify-center border border-[var(--border)] bg-[var(--surface-2)] px-0.5 text-xs leading-none tracking-tight text-[var(--text-h)]'
  return (
    <div
      className="pointer-events-none flex select-none items-center gap-2.5"
      role="img"
      aria-label={`${label} 键位：上 ${keyCodeToLabel(b.up)}，下 ${keyCodeToLabel(b.down)}，左 ${keyCodeToLabel(b.left)}，右 ${keyCodeToLabel(b.right)}，A ${keyCodeToLabel(b.a)}，B ${keyCodeToLabel(b.b)}，Select ${keyCodeToLabel(b.select)}，Start ${keyCodeToLabel(b.start)}`}
    >
      <span className="pixel-ui w-5 shrink-0 text-xs tracking-[0.12em] text-[var(--gold)]">
        {label}
      </span>
      <div className="grid h-[5.25rem] w-[5.25rem] shrink-0 grid-cols-3 grid-rows-3 gap-0.5">
        <span className={`${keyBox} col-start-2 row-start-1`}>
          {keyCodeToLabel(b.up)}
        </span>
        <span className={`${keyBox} col-start-1 row-start-2`}>
          {keyCodeToLabel(b.left)}
        </span>
        <span className={`${keyBox} col-start-3 row-start-2`}>
          {keyCodeToLabel(b.right)}
        </span>
        <span className={`${keyBox} col-start-2 row-start-3`}>
          {keyCodeToLabel(b.down)}
        </span>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <span className={`${keyBox} h-6 w-10`}>
          {keyCodeToLabel(b.select)}
        </span>
        <span className={`${keyBox} h-6 w-10`}>
          {keyCodeToLabel(b.start)}
        </span>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <span className="keycap-static flex size-9 items-center justify-center rounded-full border-2 border-[var(--accent-border)] bg-[var(--accent-soft)] text-xs text-[var(--accent)]">
          {keyCodeToLabel(b.b)}
        </span>
        <span className="keycap-static flex size-9 items-center justify-center rounded-full border-2 border-[var(--accent-border)] bg-[var(--accent-soft)] text-xs text-[var(--accent)]">
          {keyCodeToLabel(b.a)}
        </span>
      </div>
    </div>
  )
}

export default function GamePage() {
  const { id } = useParams<{ id: string }>()
  const rom = id ? getRomById(id) : undefined
  const containerRef = useRef<HTMLDivElement>(null)
  const gameFrameRef = useRef<HTMLDivElement>(null)
  const browserRef = useRef<Browser | null>(null)
  const bindingsRef = useRef(loadStructuredBindings())
  const [bindings, setBindings] = useState(() => loadStructuredBindings())
  const [keyListen, setKeyListen] = useState<{
    player: 1 | 2
    action: PadAction
  } | null>(null)
  const [gameFullscreen, setGameFullscreen] = useState(false)
  const [pseudoFullscreen, setPseudoFullscreen] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [keysHelpOpen, setKeysHelpOpen] = useState(false)
  const [keysHelpTab, setKeysHelpTab] = useState<'1p' | '2p'>('1p')
  const [pressedVirtualActions, setPressedVirtualActions] = useState<Set<PadAction>>(
    () => new Set(),
  )
  const [resetBindingsAck, setResetBindingsAck] = useState(false)
  const resetBindingsAckTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  )
  const virtualPointerActionRef = useRef<Map<number, PadAction>>(new Map())
  const pressedVirtualActionsRef = useRef<Set<PadAction>>(new Set())
  const lastCanvasTapRef = useRef(0)
  const keysHelpTitleId = useId()

  bindingsRef.current = bindings

  useEffect(() => {
    if (!keysHelpOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (keyListen) {
        e.preventDefault()
        setKeyListen(null)
        return
      }
      setKeysHelpOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [keysHelpOpen, keyListen])

  useEffect(() => {
    if (keysHelpOpen) setKeysHelpTab('1p')
  }, [keysHelpOpen])

  useEffect(() => {
    if (!keysHelpOpen) setKeyListen(null)
  }, [keysHelpOpen])

  useEffect(() => {
    if (!keysHelpOpen) {
      setResetBindingsAck(false)
      if (resetBindingsAckTimerRef.current) {
        clearTimeout(resetBindingsAckTimerRef.current)
        resetBindingsAckTimerRef.current = null
      }
    }
  }, [keysHelpOpen])

  useEffect(() => {
    return () => {
      if (resetBindingsAckTimerRef.current) {
        clearTimeout(resetBindingsAckTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!keyListen) return
    const onKeyDown = (e: KeyboardEvent) => {
      e.preventDefault()
      e.stopPropagation()
      if (e.keyCode === 27) {
        setKeyListen(null)
        return
      }
      if ([9, 16, 17, 18, 91, 92].includes(e.keyCode)) return
      const L = keyListen
      const next = assignBinding(bindingsRef.current, L.player, L.action, e.keyCode)
      setBindings(next)
      saveStructuredBindings(next)
      browserRef.current?.keyboard.setKeys(structuredToFlat(next))
      setKeyListen(null)
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => window.removeEventListener('keydown', onKeyDown, true)
  }, [keyListen])

  const isFullscreen = gameFullscreen || pseudoFullscreen

  useEffect(() => {
    const sync = () => {
      setGameFullscreen(document.fullscreenElement === gameFrameRef.current)
    }
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])

  useEffect(() => {
    if (!pseudoFullscreen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPseudoFullscreen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pseudoFullscreen])

  useEffect(() => {
    const detectTouchDevice = () =>
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(any-pointer: coarse)').matches ||
      navigator.maxTouchPoints > 0
    const sync = () => setIsTouchDevice(detectTouchDevice())
    sync()
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
  }, [])

  useEffect(() => {
    if (!rom) return
    const container = containerRef.current
    if (!container) return

    let cancelled = false
    let browser: Browser | null = null
    let req: XMLHttpRequest | undefined

    const fitToContainer = () => {
      if (cancelled) return
      browser?.fitInParent()
    }

    const ro = new ResizeObserver(() => {
      fitToContainer()
    })
    ro.observe(container)

    setError(null)
    setLoading(true)

    void import('jsnes')
      .then(({ Browser: JsnBrowser }) => {
        if (cancelled) return
        browser = new JsnBrowser({
          container,
          onError: (e) => {
            if (cancelled) return
            setError(String(e))
          },
        })
        browser.keyboard.setKeys(structuredToFlat(bindingsRef.current))
        browserRef.current = browser

        req = JsnBrowser.loadROMFromURL(rom.romUrl, (err, data) => {
          if (cancelled) {
            browser?.destroy()
            return
          }
          if (err || data === undefined) {
            setError(err?.message ?? '无法加载 ROM 文件')
            setLoading(false)
            browser?.destroy()
            browser = null
            return
          }
          try {
            if (!browser) throw new Error('模拟器未初始化')
            // 不直接调用 browser.loadROM（它会立刻 start），
            // 先在载入 ROM 后、启动渲染前关闭 TV 安全区裁剪，避免首帧出现黑边闪动
            browser.nes.loadROM(data)
            const nesInternal = browser.nes as unknown as {
              ppu?: { clipToTvSize?: boolean }
            }
            if (nesInternal.ppu) nesInternal.ppu.clipToTvSize = false
            browser.start()
            const canvas = container.querySelector('canvas')
            // 取四角与中心：PPU 安全区裁剪/启动阶段边缘会被涂黑，
            // 必须等整幅画面（含四角）都稳定出图后再撤占位层
            const samplePoints: [number, number][] = [
              [4, 4],
              [252, 4],
              [4, 236],
              [252, 236],
              [128, 120],
            ]
            const startedAt = performance.now()
            let stableFrames = 0
            const revealWhenStable = () => {
              if (cancelled) return
              let drawn = false
              const ctx = canvas?.getContext('2d')
              if (canvas && ctx) {
                drawn = samplePoints.every(([x, y]) => {
                  const d = ctx.getImageData(x, y, 1, 1).data
                  return d[0] + d[1] + d[2] > 0
                })
              }
              stableFrames = drawn ? stableFrames + 1 : 0
              if (
                stableFrames >= 12 ||
                performance.now() - startedAt > 2500
              ) {
                fitToContainer()
                setLoading(false)
                return
              }
              requestAnimationFrame(revealWhenStable)
            }
            requestAnimationFrame(revealWhenStable)
          } catch (e) {
            setError(String(e))
            setLoading(false)
            browser?.destroy()
            browser = null
          }
        })
      })
      .catch((e) => {
        if (cancelled) return
        setError(String(e))
        setLoading(false)
      })

    return () => {
      cancelled = true
      browserRef.current = null
      ro.disconnect()
      req?.abort()
      browser?.destroy()
    }
  }, [rom])

  useEffect(() => {
    browserRef.current?.keyboard.setKeys(structuredToFlat(bindings))
  }, [bindings])

  useEffect(() => {
    pressedVirtualActionsRef.current = pressedVirtualActions
  }, [pressedVirtualActions])

  useEffect(() => {
    return () => {
      const browserLike = browserRef.current as
        | (Browser & {
            nes?: {
              buttonUp: (player: number, button: number) => void
            }
          })
        | null
      for (const action of pressedVirtualActionsRef.current) {
        browserLike?.nes?.buttonUp(1, ACTION_TO_BTN[action])
      }
    }
  }, [])

  if (!id || !rom) {
    return <Navigate to="/" replace />
  }

  const toggleGameFullscreen = () => {
    const el = gameFrameRef.current
    if (!el) return
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {})
      return
    }
    if (pseudoFullscreen) {
      setPseudoFullscreen(false)
      return
    }
    if (typeof el.requestFullscreen !== 'function') {
      setPseudoFullscreen(true)
      return
    }
    void el.requestFullscreen().catch(() => {
      setPseudoFullscreen(true)
    })
  }

  const handleCanvasPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch' && e.pointerType !== 'mouse') return
    if (e.pointerType === 'mouse' && e.button !== 0) return
    const now = Date.now()
    if (now - lastCanvasTapRef.current < 350) {
      lastCanvasTapRef.current = 0
      toggleGameFullscreen()
    } else {
      lastCanvasTapRef.current = now
    }
  }

  const resetKeyBindings = () => {
    setBindings(DEFAULT_STRUCTURED)
    saveStructuredBindings(DEFAULT_STRUCTURED)
    bindingsRef.current = DEFAULT_STRUCTURED
    browserRef.current?.keyboard.setKeys(structuredToFlat(DEFAULT_STRUCTURED))
    setResetBindingsAck(true)
    if (resetBindingsAckTimerRef.current) {
      clearTimeout(resetBindingsAckTimerRef.current)
    }
    resetBindingsAckTimerRef.current = setTimeout(() => {
      setResetBindingsAck(false)
      resetBindingsAckTimerRef.current = null
    }, 2000)
  }

  const pressVirtualAction = (action: PadAction) => {
    if (pressedVirtualActions.has(action)) return
    const browserLike = browserRef.current as
      | (Browser & {
          nes?: {
            buttonDown: (player: number, button: number) => void
          }
        })
      | null
    browserLike?.nes?.buttonDown(1, ACTION_TO_BTN[action])
    setPressedVirtualActions((prev) => {
      const next = new Set(prev)
      next.add(action)
      return next
    })
  }

  const releaseVirtualAction = (action: PadAction) => {
    const browserLike = browserRef.current as
      | (Browser & {
          nes?: {
            buttonUp: (player: number, button: number) => void
          }
        })
      | null
    browserLike?.nes?.buttonUp(1, ACTION_TO_BTN[action])
    setPressedVirtualActions((prev) => {
      if (!prev.has(action)) return prev
      const next = new Set(prev)
      next.delete(action)
      return next
    })
  }

  const bindVirtualPadPointer = (action: PadAction) => ({
    onPointerDown: (e: ReactPointerEvent<HTMLButtonElement>) => {
      e.preventDefault()
      virtualPointerActionRef.current.set(e.pointerId, action)
      e.currentTarget.setPointerCapture(e.pointerId)
      pressVirtualAction(action)
    },
    onPointerUp: (e: ReactPointerEvent<HTMLButtonElement>) => {
      e.preventDefault()
      const mapped = virtualPointerActionRef.current.get(e.pointerId)
      if (!mapped) return
      virtualPointerActionRef.current.delete(e.pointerId)
      releaseVirtualAction(mapped)
    },
    onPointerCancel: (e: ReactPointerEvent<HTMLButtonElement>) => {
      const mapped = virtualPointerActionRef.current.get(e.pointerId)
      if (!mapped) return
      virtualPointerActionRef.current.delete(e.pointerId)
      releaseVirtualAction(mapped)
    },
    onLostPointerCapture: (e: ReactPointerEvent<HTMLButtonElement>) => {
      const mapped = virtualPointerActionRef.current.get(e.pointerId)
      if (!mapped) return
      virtualPointerActionRef.current.delete(e.pointerId)
      releaseVirtualAction(mapped)
    },
    onContextMenu: (e: ReactMouseEvent<HTMLButtonElement>) => {
      e.preventDefault()
    },
  })

  const romIndex = roms.findIndex((r) => r.id === rom.id)
  const prevRom = roms[(romIndex - 1 + roms.length) % roms.length]
  const nextRom = roms[(romIndex + 1) % roms.length]
  const relatedRoms = roms
    .filter(
      (r) =>
        r.id !== rom.id &&
        r.tags.some((tag) => rom.tags.includes(tag)),
    )
    .slice(0, 4)
  return (
    <div className="flex min-h-full flex-col px-4 pb-12 pt-5 text-left sm:px-5">
      <div className="mx-auto mb-4 flex w-full max-w-[min(1200px,100%)] items-center justify-between gap-3">
        <Link
          to="/"
          className="pixel-ui inline-flex items-center gap-1.5 border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--text-h)] no-underline shadow-[2px_2px_0_var(--gold)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <ArrowLeft className="size-3.5 shrink-0" strokeWidth={2} aria-hidden />
          返回游戏库
        </Link>
        <button
          type="button"
          className="pixel-ui inline-flex items-center gap-1.5 border-2 border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs text-[var(--text-h)] shadow-[2px_2px_0_var(--gold)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          aria-label="全屏"
          title="全屏（也可双击画面）"
          onClick={toggleGameFullscreen}
        >
          <Maximize className="size-3.5 shrink-0" strokeWidth={2} aria-hidden />
          全屏
        </button>
      </div>
      <div className="mx-auto grid w-full max-w-[min(1200px,100%)] grid-cols-1 gap-6 lg:grid-cols-[minmax(0,760px)_24.5rem] lg:items-start lg:justify-between lg:gap-x-12">
      <div
        ref={gameFrameRef}
        className={`relative flex w-full max-w-[min(760px,100%)] flex-col [&:fullscreen]:h-screen [&:fullscreen]:min-h-0 [&:fullscreen]:w-screen [&:fullscreen]:max-w-none [&:fullscreen]:bg-black ${
          pseudoFullscreen ? 'game-frame-pseudo' : ''
        } ${isFullscreen ? 'touch-none' : ''}`}
      >
        {loading && !error && (
          <div
            className="pointer-events-none absolute inset-0 z-[3] m-0 flex items-center justify-center bg-[#120d0b] text-gray-200"
            role="status"
            aria-live="polite"
            aria-busy="true"
          >
            <div className="flex flex-col items-center gap-3">
              <PixelCartridgeLoader className="h-32 w-32" />
              <span className="pixel-ui text-xs tracking-[0.12em] text-[#e3ad4b]">
                正在读取卡带…
              </span>
            </div>
          </div>
        )}
        {error && (
          <div
            className="mb-4 flex flex-col items-start gap-2 bg-red-600/12 px-[18px] py-4 text-[var(--text-h)]"
            role="alert"
          >
            <p>{error}</p>
            <p className="text-xs text-[var(--text)]">
              请确认 <code>src/data/roms.ts</code> 里该游戏的 <code>romUrl</code>{' '}
              正确。若使用本地文件，请放到 <code>public/roms</code>
              ；若使用网络地址，需对方服务器允许跨域（CORS），否则浏览器无法读取。
            </p>
            <Link
              className="font-medium text-[var(--accent)]"
              to="/"
            >
              返回游戏库
            </Link>
          </div>
        )}
        <div
          className={
            isFullscreen
              ? `flex min-h-0 flex-1 items-center justify-center p-2 ${
                  isTouchDevice
                    ? 'pb-[calc(10.5rem+env(safe-area-inset-bottom))]'
                    : ''
                }`
              : undefined
          }
        >
          <div
            ref={containerRef}
            className={`touch-manipulation overflow-hidden bg-transparent leading-none outline-none [&_canvas]:block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--accent)] ${
              loading || error ? 'invisible' : ''
            } ${
              isFullscreen
                ? `aspect-[256/240] max-w-full shrink-0 ${
                    isTouchDevice
                      ? 'w-[min(100%,min(100vw,calc((100dvh-11rem)*256/240)))]'
                      : 'w-[min(100%,min(100vw,calc((100dvh-1rem)*256/240)))]'
                  }`
                : 'aspect-[256/240] w-full'
            }`}
            tabIndex={0}
            aria-label={`${rom.title} 游戏画面`}
            onPointerUp={handleCanvasPointerUp}
          />
        </div>

        <div
          className={`pointer-events-none fixed inset-x-0 bottom-[max(0.5rem,env(safe-area-inset-bottom))] z-[40] px-2 ${
            isTouchDevice ? 'block' : 'hidden'
          }`}
        >
          <div className="arcade-panel pointer-events-auto mx-auto grid w-full max-w-md grid-cols-[1fr_auto_1fr] items-end gap-3  p-3">
            <div className="grid h-[7.5rem] w-[7.5rem] grid-cols-3 grid-rows-3 gap-1 justify-self-start">
              <button
                type="button"
                className={`col-start-2 row-start-1 arcade-key  border-2 text-xs font-bold leading-none transition-all touch-none select-none ${
                  pressedVirtualActions.has('up')
                    ? 'border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent)]'
                    : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                }`}
                aria-label="1P 上"
                {...bindVirtualPadPointer('up')}
              >
                ↑
              </button>
              <button
                type="button"
                className={`col-start-1 row-start-2 arcade-key  border-2 text-xs font-bold leading-none transition-all touch-none select-none ${
                  pressedVirtualActions.has('left')
                    ? 'border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent)]'
                    : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                }`}
                aria-label="1P 左"
                {...bindVirtualPadPointer('left')}
              >
                ←
              </button>
              <button
                type="button"
                className={`col-start-3 row-start-2 arcade-key  border-2 text-xs font-bold leading-none transition-all touch-none select-none ${
                  pressedVirtualActions.has('right')
                    ? 'border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent)]'
                    : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                }`}
                aria-label="1P 右"
                {...bindVirtualPadPointer('right')}
              >
                →
              </button>
              <button
                type="button"
                className={`col-start-2 row-start-3 arcade-key  border-2 text-xs font-bold leading-none transition-all touch-none select-none ${
                  pressedVirtualActions.has('down')
                    ? 'border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent)]'
                    : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                }`}
                aria-label="1P 下"
                {...bindVirtualPadPointer('down')}
              >
                ↓
              </button>
            </div>
            <div className="mb-2 flex flex-col items-center justify-center gap-2">
              <button
                type="button"
                className={`arcade-key min-w-[4.5rem] border-2 px-2 py-1.5 text-xs font-bold uppercase tracking-wider leading-none transition-all touch-none select-none ${
                  pressedVirtualActions.has('select')
                    ? 'border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent)]'
                    : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                }`}
                aria-label="1P Select"
                {...bindVirtualPadPointer('select')}
              >
                Select
              </button>
              <button
                type="button"
                className={`arcade-key min-w-[4.5rem] border-2 px-2 py-1.5 text-xs font-bold uppercase tracking-wider leading-none transition-all touch-none select-none ${
                  pressedVirtualActions.has('start')
                    ? 'border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent)]'
                    : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                }`}
                aria-label="1P Start"
                {...bindVirtualPadPointer('start')}
              >
                Start
              </button>
            </div>
            <div className="justify-self-end flex items-center gap-2">
              <div className="flex items-center gap-2">
              <button
                type="button"
                className={`pixel-ui arcade-key size-14 rounded-full border-2 text-2xl transition-all touch-none select-none ${
                  pressedVirtualActions.has('b')
                    ? 'border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent)]'
                    : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                }`}
                aria-label="1P B"
                {...bindVirtualPadPointer('b')}
              >
                B
              </button>
              <button
                type="button"
                className={`pixel-ui arcade-key size-14 rounded-full border-2 text-2xl transition-all touch-none select-none ${
                  pressedVirtualActions.has('a')
                    ? 'border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent)]'
                    : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                }`}
                aria-label="1P A"
                {...bindVirtualPadPointer('a')}
              >
                A
              </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <aside className="flex min-w-0 flex-col gap-4">
        <section className="relative border-2 border-[var(--accent-border)] bg-[var(--surface)] p-4 pt-5 shadow-[var(--shadow-sm)]">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-[repeating-linear-gradient(90deg,var(--accent)_0_18px,var(--gold)_18px_36px)]" />
          <div className="flex items-center justify-between gap-2">
            <span className="pixel-ui text-xs tracking-[0.18em] text-[var(--accent)]">
              NOW PLAYING
            </span>
            <span className="flex items-center gap-2">
              <span className="pixel-ui text-xs tracking-[0.16em] text-[var(--gold)]">
                NO.{String(romIndex + 1).padStart(2, '0')}
              </span>
              <PixelStar className="h-3 w-3 text-[var(--gold)]" />
            </span>
          </div>
          <div className="mt-3 flex items-start gap-3">
            <RomCoverThumb
              cover={rom.cover}
              className="aspect-[3/4] w-16 shrink-0 overflow-hidden border-2 border-[var(--border)] bg-[#0d0e12] shadow-[2px_2px_0_var(--gold)]"
              imgClassName="block h-full w-full object-cover"
            />
            <div className="min-w-0 flex-1">
              <h1 className="pixel-text m-0 text-2xl leading-tight tracking-[0.02em] text-[var(--text-h)]">
                {rom.title}
              </h1>
              {rom.tags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {rom.tags.map((tag, i) => (
                    <span
                      key={`${rom.id}-${tag}-${i}`}
                      className="pixel-ui border border-[var(--accent-border)] bg-[var(--accent-soft)] px-1.5 py-0.5 text-xs leading-none text-[var(--accent)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
            {rom.description}
          </p>
        </section>

        {!isTouchDevice && (
          <section className="border-2 border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-sm)]">
            <div className="flex items-center justify-between gap-2">
              <h2 className="m-0 text-2xl leading-none text-[var(--text-h)]">
                操作
              </h2>
              <button
                type="button"
                className="pixel-ui inline-flex items-center gap-1.5 border-2 border-[var(--border)] bg-[var(--surface-2)] px-2 py-1 text-xs text-[var(--text-h)] shadow-[2px_2px_0_var(--gold)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                onClick={() => setKeysHelpOpen(true)}
              >
                <Keyboard className="size-3.5 shrink-0" strokeWidth={2} aria-hidden />
                自定义
              </button>
            </div>
            <div className="mt-3 flex flex-col gap-4">
              <PlayerPadPreview label="1P" b={bindings.p1} />
              <PlayerPadPreview label="2P" b={bindings.p2} />
            </div>
            <p className="m-0 mt-3 text-xs text-[var(--text-muted)]">
              双击画面切换全屏
            </p>
          </section>
        )}

        <section className="border-2 border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-sm)]">
          <h2 className="m-0 text-2xl leading-none text-[var(--text-h)]">
            换一盘
          </h2>
          <div className="mt-3 flex items-center gap-2">
            <Link
              to={`/game/${prevRom.id}`}
              className="pixel-ui inline-flex flex-1 items-center justify-center gap-1 border-2 border-[var(--border)] bg-[var(--surface-2)] px-2 py-1.5 text-xs text-[var(--text-h)] no-underline shadow-[2px_2px_0_var(--gold)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <ArrowLeft className="size-3 shrink-0" strokeWidth={2} aria-hidden />
              上一盘
            </Link>
            <Link
              to={`/game/${nextRom.id}`}
              className="pixel-ui inline-flex flex-1 items-center justify-center gap-1 border-2 border-[var(--border)] bg-[var(--surface-2)] px-2 py-1.5 text-xs text-[var(--text-h)] no-underline shadow-[2px_2px_0_var(--gold)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              下一盘
              <ArrowRight className="size-3 shrink-0" strokeWidth={2} aria-hidden />
            </Link>
          </div>
          {relatedRoms.length > 0 && (
            <>
              <p className="m-0 mb-2 mt-4 text-xs text-[var(--text-muted)]">
                同类游戏
              </p>
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
                {relatedRoms.map((r) => (
                  <li key={r.id}>
                    <Link
                      to={`/game/${r.id}`}
                      className="flex items-center gap-2.5 border border-transparent px-1.5 py-1.5 text-xs text-[var(--text-h)] no-underline transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    >
                      <RomCoverThumb
                        cover={r.cover}
                        className="aspect-[3/4] w-8 shrink-0 overflow-hidden border border-[var(--border)] bg-[#0d0e12]"
                        imgClassName="block h-full w-full object-cover"
                      />
                      <span className="pixel-ui line-clamp-1 min-w-0 flex-1">
                        {r.title}
                      </span>
                      <ArrowRight
                        className="size-3 shrink-0 text-[var(--gold)]"
                        strokeWidth={2}
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </aside>
      </div>

      {keysHelpOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-4 pb-8 sm:items-center sm:p-6"
          role="presentation"
        >
          <div
            className="absolute inset-0 cursor-default bg-[rgba(8,8,12,0.55)] backdrop-blur-[2px]"
            role="presentation"
            onClick={() => {
              if (!keyListen) setKeysHelpOpen(false)
            }}
          />
          <div
            id="keys-help-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={keysHelpTitleId}
            className="relative z-[1] max-h-[min(90dvh,720px)] w-full max-w-xl overflow-y-auto  border border-[var(--border)] bg-[var(--bg)] p-5 text-left shadow-[0_16px_48px_rgba(0,0,0,0.22)]"
          >
            <div className="flex items-start justify-between gap-3">
              <h2
                id={keysHelpTitleId}
                className="m-0 text-2xl font-semibold text-[var(--text-h)]"
              >
                自定义按键
              </h2>
              <button
                type="button"
                className="inline-flex size-9 shrink-0 items-center justify-center  text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text-h)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                aria-label="关闭"
                onClick={() => setKeysHelpOpen(false)}
              >
                <X size={20} strokeWidth={2} aria-hidden />
              </button>
            </div>
            <div
              className="mt-4 flex w-full justify-center"
              role="tablist"
              aria-label="玩家"
            >
              <div className="inline-flex  bg-[var(--surface-2)] p-1 ring-1 ring-[var(--border)]">
                <button
                  type="button"
                  id="keys-help-tab-1p"
                  role="tab"
                  aria-selected={keysHelpTab === '1p'}
                  aria-controls="keys-help-panel-1p"
                  tabIndex={keysHelpTab === '1p' ? 0 : -1}
                  className={`min-w-[5.5rem]  px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    keysHelpTab === '1p'
                      ? 'bg-[var(--bg)] text-[var(--text-h)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-h)]'
                  }`}
                  onClick={() => setKeysHelpTab('1p')}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') {
                      e.preventDefault()
                      setKeysHelpTab('2p')
                      queueMicrotask(() =>
                        document.getElementById('keys-help-tab-2p')?.focus(),
                      )
                    }
                  }}
                >
                  1P
                </button>
                <button
                  type="button"
                  id="keys-help-tab-2p"
                  role="tab"
                  aria-selected={keysHelpTab === '2p'}
                  aria-controls="keys-help-panel-2p"
                  tabIndex={keysHelpTab === '2p' ? 0 : -1}
                  className={`min-w-[5.5rem]  px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    keysHelpTab === '2p'
                      ? 'bg-[var(--bg)] text-[var(--text-h)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-h)]'
                  }`}
                  onClick={() => setKeysHelpTab('2p')}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowLeft') {
                      e.preventDefault()
                      setKeysHelpTab('1p')
                      queueMicrotask(() =>
                        document.getElementById('keys-help-tab-1p')?.focus(),
                      )
                    }
                  }}
                >
                  2P
                </button>
              </div>
            </div>

            <div
              id="keys-help-panel-1p"
              role="tabpanel"
              aria-labelledby="keys-help-tab-1p"
              hidden={keysHelpTab !== '1p'}
              className="mt-4"
            >
              <p className="sr-only">
                {`1P：${keyCodeToLabel(bindings.p1.up)}、${keyCodeToLabel(bindings.p1.left)}、${keyCodeToLabel(bindings.p1.down)}、${keyCodeToLabel(bindings.p1.right)} 移动；${keyCodeToLabel(bindings.p1.a)} 为 A、${keyCodeToLabel(bindings.p1.b)} 为 B；${keyCodeToLabel(bindings.p1.select)}、${keyCodeToLabel(bindings.p1.start)} 为 Select、Start。`}
              </p>
              <p className="mt-1 text-center text-xs text-[var(--text-muted)]">
                点击示意图上对应区域修改键位；编辑时键名会清空并闪烁，按下新键保存，Esc
                取消。若与另一项冲突，冲突项会恢复为默认键。
              </p>
              <PlayerPadDiagram
                player={1}
                bindings={bindings}
                keyListen={keyListen}
                setKeyListen={setKeyListen}
              />
            </div>

            <div
              id="keys-help-panel-2p"
              role="tabpanel"
              aria-labelledby="keys-help-tab-2p"
              hidden={keysHelpTab !== '2p'}
              className="mt-4"
            >
              <p className="sr-only">
                {`2P：${keyCodeToLabel(bindings.p2.up)}、${keyCodeToLabel(bindings.p2.left)}、${keyCodeToLabel(bindings.p2.down)}、${keyCodeToLabel(bindings.p2.right)} 移动；${keyCodeToLabel(bindings.p2.a)} 为 A、${keyCodeToLabel(bindings.p2.b)} 为 B；${keyCodeToLabel(bindings.p2.select)}、${keyCodeToLabel(bindings.p2.start)} 为 Select、Start。`}
              </p>
              <p className="mt-1 text-center text-xs text-[var(--text-muted)]">
                点击示意图上对应区域修改键位；编辑时键名会清空并闪烁，按下新键保存，Esc
                取消。若与另一项冲突，冲突项会恢复为默认键。
              </p>
              <PlayerPadDiagram
                player={2}
                bindings={bindings}
                keyListen={keyListen}
                setKeyListen={setKeyListen}
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2 border-t border-[var(--border)] pt-4">
              <span className="sr-only" aria-live="polite" aria-atomic="true">
                {resetBindingsAck ? '已恢复为默认键位' : ''}
              </span>
              <button
                type="button"
                className={`inline-flex items-center gap-1.5  border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  resetBindingsAck
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-h)] hover:bg-[var(--bg)]'
                }`}
                onClick={resetKeyBindings}
              >
                {resetBindingsAck ? (
                  <Check size={16} strokeWidth={2.5} aria-hidden />
                ) : (
                  <RotateCcw size={16} strokeWidth={2} aria-hidden />
                )}
                {resetBindingsAck ? '已恢复' : '恢复默认键位'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
