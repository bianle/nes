import { Menu, Search, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import SimpleBar from 'simplebar-react'
import { PixelPadIcon } from '../components/PixelArt'
import RetroSoundToggle from '../components/RetroSoundToggle'
import { useGlobalSearch } from '../context/GlobalSearchContext'

function navSegmentClassName({ isActive }: { isActive: boolean }) {
  return `pixel-ui inline-flex h-full shrink-0 flex-1 items-center justify-center whitespace-nowrap px-3 text-xs leading-none tracking-wider no-underline transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent)] ${
    isActive
      ? 'bg-[var(--accent)] text-white'
      : 'text-[var(--text-muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]'
  }`
}

export default function AppLayout() {
  const { isOpen, open, close } = useGlobalSearch()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col bg-[var(--bg)] text-left">
      <SimpleBar className="h-full min-h-0 w-full flex-1">
        <div className="flex min-h-[100svh] flex-col">
          <header className="sticky top-0 z-20 shrink-0 border-b-2 border-[var(--border)] bg-[var(--bg)]">
            <div className="h-1 w-full bg-[repeating-linear-gradient(90deg,var(--accent)_0_18px,var(--gold)_18px_36px)]" />
            <div className="mx-auto flex h-12 w-full max-w-[min(1240px,100%)] items-center gap-4 px-4 sm:px-5">
              <Link
                to="/"
                className="group inline-flex min-w-0 shrink items-center gap-2 font-semibold tracking-tight text-[var(--text-h)] no-underline transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span className="inline-flex size-8 shrink-0 items-center justify-center  border-2 border-[var(--accent)] bg-[var(--surface)] shadow-[2px_2px_0_var(--gold)] transition-transform group-hover:-translate-y-0.5">
                  <PixelPadIcon className="h-4 w-6" />
                </span>
                <span className="pixel-text truncate text-2xl leading-none text-[var(--text-h)]">
                  小霸王其乐无穷
                </span>
              </Link>
              <div className="flex min-w-0 flex-1 items-center justify-end gap-3 sm:gap-5">
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    className={`inline-flex h-7 min-h-7 shrink-0 items-center gap-1.5 border-2 px-2 text-xs leading-none shadow-[2px_2px_0_var(--gold)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:gap-2 sm:px-2.5 ${
                      isOpen
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]'
                    }`}
                    aria-expanded={isOpen}
                    aria-haspopup="dialog"
                    aria-label="搜索游戏"
                    title="搜索（Ctrl+K）"
                    onClick={() => (isOpen ? close() : open())}
                  >
                    <Search className="size-3 shrink-0" strokeWidth={2} aria-hidden />
                    <span className="hidden select-none text-xs leading-none sm:inline">
                      Ctrl K
                    </span>
                  </button>
                  <nav
                    className="hidden h-7 shrink-0 items-stretch divide-x-2 divide-[var(--border)] border-2 border-[var(--border)] bg-[var(--surface-2)] shadow-[2px_2px_0_var(--gold)] sm:flex"
                    aria-label="主导航"
                  >
                    <NavLink to="/" end className={navSegmentClassName}>
                      游戏库
                    </NavLink>
                    <NavLink to="/about" className={navSegmentClassName}>
                      关于
                    </NavLink>
                  </nav>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <div className="hidden items-center gap-1.5 sm:flex">
                    <RetroSoundToggle />
                  </div>
                  <button
                    type="button"
                    className={`inline-flex h-7 min-h-7 w-7 shrink-0 items-center justify-center border-2 shadow-[2px_2px_0_var(--gold)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:hidden ${
                      mobileMenuOpen
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]'
                    }`}
                    aria-label={mobileMenuOpen ? '收起菜单' : '展开菜单'}
                    aria-expanded={mobileMenuOpen}
                    aria-controls="mobile-main-menu"
                    onClick={() => setMobileMenuOpen((v) => !v)}
                  >
                    {mobileMenuOpen ? (
                      <X className="size-3.5" strokeWidth={2} aria-hidden />
                    ) : (
                      <Menu className="size-3.5" strokeWidth={2} aria-hidden />
                    )}
                  </button>
                </div>
              </div>
            </div>
            {mobileMenuOpen && (
              <div
                id="mobile-main-menu"
                className="border-t border-[var(--border)] bg-[var(--bg)] px-4 py-3 sm:hidden"
              >
                <nav
                  className="flex h-7 w-full items-stretch divide-x-2 divide-[var(--border)] border-2 border-[var(--border)] bg-[var(--surface-2)] shadow-[2px_2px_0_var(--gold)]"
                  aria-label="主导航"
                >
                  <NavLink
                    to="/"
                    end
                    className={navSegmentClassName}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    游戏库
                  </NavLink>
                  <NavLink
                    to="/about"
                    className={navSegmentClassName}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    关于
                  </NavLink>
                </nav>
                <div className="mt-3 flex items-center gap-3 border-t border-[var(--border)] pt-3">
                  <RetroSoundToggle />
                </div>
              </div>
            )}
          </header>

          <main className="flex min-h-0 w-full min-w-0 flex-1 flex-col bg-[var(--bg)]">
            <Outlet />
          </main>
          <footer className="shrink-0 border-t border-dashed border-[var(--border)] bg-[var(--bg)] py-5 text-center text-xs text-[var(--text-muted)]">
            <div className="mx-auto w-full max-w-[min(1240px,100%)] px-4 sm:px-5">
              <p className="m-0 leading-relaxed">
                <a
                  href="https://bianle.me"
                  target="_blank"
                  rel="noopener"
                  className="pixel-ui tracking-[0.12em] transition-colors hover:text-[var(--accent)]"
                >
                  bianle.me
                </a>
              </p>
            </div>
          </footer>
        </div>
      </SimpleBar>
    </div>
  )
}
