import { Link } from 'react-router-dom'
import { PixelMushroom, PixelStar } from '../components/PixelArt'
import { RomCoverThumb } from '../components/RomCoverThumb'
import { roms } from '../data/roms'

export default function RomList() {
  return (
    <div className="flex flex-1 flex-col px-5 pb-12 pt-5 text-left">
      <section className="pixel-grid relative mx-auto mb-5 w-full max-w-[min(1200px,100%)] overflow-hidden rounded-[var(--radius)] border-2 border-[var(--accent-border)] bg-[var(--surface)] px-5 py-5 shadow-[var(--shadow-sm)] sm:px-7">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-[repeating-linear-gradient(90deg,var(--accent)_0_18px,var(--gold)_18px_36px)]" />
        <div className="relative flex items-center gap-5">
          <PixelMushroom className="pixel-float h-14 w-14 shrink-0 drop-shadow-[2px_2px_0_rgba(0,0,0,0.18)] sm:h-16 sm:w-16" />
          <div className="min-w-0 flex-1">
            <p className="m-0 font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[var(--accent)]">
              FAMICOM · 8-BIT ARCADE
            </p>
            <h1 className="pixel-text m-0 mt-2 text-left text-2xl leading-none tracking-[0.04em] text-[var(--text-h)] max-lg:text-xl">
              插上卡带，重开一局
            </h1>
            <p className="m-0 mt-2.5 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
              红白机像素游戏厅 · 共 {roms.length} 盘卡带 · 挑一盘开始吧
            </p>
          </div>
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <PixelStar className="h-4 w-4 text-[var(--gold)]" />
            <PixelStar className="h-2.5 w-2.5 translate-y-2 text-[var(--accent)]" />
          </div>
        </div>
      </section>

      <ul className="m-0 mx-auto grid w-full max-w-[min(1200px,100%)] list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {roms.map((rom, index) => (
          <li key={rom.id} className="min-h-0 min-w-0">
            <Link
              className="retro-card group flex h-full min-h-[6.5rem] flex-row items-start gap-3 rounded-[var(--radius)] bg-[var(--surface-2)] p-3 pt-4 text-inherit no-underline hover:bg-[var(--accent-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--accent)] sm:gap-3.5 sm:p-3.5 sm:pt-4"
              to={`/game/${rom.id}`}
            >
              <div className="relative shrink-0">
                <RomCoverThumb
                  cover={rom.cover}
                  className="aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-[var(--radius-sm)] border-2 border-[var(--border)] bg-[#0d0e12] shadow-[2px_2px_0_var(--gold)] sm:w-24"
                  imgClassName="block h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-0 flex items-end justify-end p-1.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="rounded-[3px] bg-[var(--accent)] px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-white shadow-[1px_1px_0_var(--gold)]">
                    PLAY
                  </span>
                </span>
              </div>
              <div className="flex min-h-0 min-w-0 flex-1 flex-col self-stretch gap-1.5">
                <span className="font-mono text-[10px] font-bold leading-none tracking-[0.18em] text-[var(--gold)]">
                  NO.{String(index + 1).padStart(2, '0')}
                </span>
                <span className="line-clamp-2 text-[14px] font-semibold leading-snug text-[var(--text-h)] sm:text-[15px]">
                  {rom.title}
                </span>
                {rom.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {rom.tags.map((tag, i) => (
                      <span
                        key={`${rom.id}-${tag}-${i}`}
                        className="rounded-[3px] border border-[var(--accent-border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] font-medium leading-none text-[var(--accent)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <p className="line-clamp-2 text-[11px] leading-snug text-[var(--text-muted)] sm:text-xs">
                  {rom.description}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {roms.length === 0 && (
        <p className="mx-auto mt-6 w-full max-w-[min(1200px,100%)] text-center text-sm text-[var(--text-muted)]">
          暂无游戏。
        </p>
      )}
    </div>
  )
}
