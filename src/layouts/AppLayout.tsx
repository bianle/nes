import { Menu, Search, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import SimpleBar from 'simplebar-react'
import { PixelPadIcon } from '../components/PixelArt'
import RetroSoundToggle from '../components/RetroSoundToggle'
import ThemeToggle from '../components/ThemeToggle'
import { useGlobalSearch } from '../context/GlobalSearchContext'

function navLinkClassName({ isActive }: { isActive: boolean }) {
  return `pixel-ui inline-flex h-6 items-center text-sm font-semibold leading-none no-underline transition-colors focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
    isActive
      ? 'text-[var(--accent)] underline decoration-2 underline-offset-[6px] decoration-[var(--gold)]'
      : 'text-[var(--text-muted)] hover:text-[var(--accent)]'
  }`
}

export default function AppLayout() {
  const { isOpen, open, close } = useGlobalSearch()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col bg-[var(--bg)] text-left">
      <SimpleBar className="h-full min-h-0 w-full flex-1">
        <div className="flex min-h-full flex-col">
          <header className="sticky top-0 z-20 shrink-0 border-b-2 border-[var(--border)] bg-[var(--bg)]">
            <div className="h-1 w-full bg-[repeating-linear-gradient(90deg,var(--accent)_0_18px,var(--gold)_18px_36px)]" />
            <div className="mx-auto flex h-12 max-w-[min(1200px,100%)] items-center gap-4 px-4 sm:px-5">
              <Link
                to="/"
                className="group inline-flex min-w-0 shrink items-center gap-2 text-lg font-semibold tracking-tight text-[var(--text-h)] no-underline transition-opacity hover:opacity-90 focus-visible:rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[6px] border-2 border-[var(--accent)] bg-[var(--surface)] shadow-[2px_2px_0_var(--gold)] transition-transform group-hover:-translate-y-0.5">
                  <PixelPadIcon className="h-4 w-6" />
                </span>
                <span className="pixel-text truncate text-[15px] text-[var(--text-h)]">
                  小霸王其乐无穷
                </span>
              </Link>
              <div className="flex min-w-0 flex-1 items-center justify-end gap-3 sm:gap-5">
                <div className="flex min-w-0 items-center gap-5 sm:gap-7">
                  <button
                    type="button"
                    className={`inline-flex h-6 min-h-6 shrink-0 items-center gap-1.5 rounded-full px-2 text-xs leading-none text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:gap-2 sm:px-2.5 ${
                      isOpen
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'bg-[var(--surface-2)] hover:bg-[var(--accent-soft)]'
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
                    className="hidden shrink-0 items-center gap-5 sm:flex sm:gap-7"
                    aria-label="主导航"
                  >
                    <NavLink to="/" end className={navLinkClassName}>
                      游戏库
                    </NavLink>
                    <NavLink to="/about" className={navLinkClassName}>
                      关于
                    </NavLink>
                  </nav>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <div className="hidden items-center gap-1.5 sm:flex">
                    <ThemeToggle />
                    <RetroSoundToggle />
                  </div>
                  <button
                    type="button"
                    className="inline-flex size-9 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:hidden"
                    aria-label={mobileMenuOpen ? '收起菜单' : '展开菜单'}
                    aria-expanded={mobileMenuOpen}
                    aria-controls="mobile-main-menu"
                    onClick={() => setMobileMenuOpen((v) => !v)}
                  >
                    {mobileMenuOpen ? (
                      <X className="size-4" strokeWidth={2} aria-hidden />
                    ) : (
                      <Menu className="size-4" strokeWidth={2} aria-hidden />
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
                <nav className="flex flex-col gap-3" aria-label="主导航">
                  <NavLink
                    to="/"
                    end
                    className={navLinkClassName}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    游戏库
                  </NavLink>
                  <NavLink
                    to="/about"
                    className={navLinkClassName}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    关于
                  </NavLink>
                </nav>
                <div className="mt-3 flex items-center gap-3 border-t border-[var(--border)] pt-3">
                  <span className="text-xs text-[var(--text-muted)]">主题</span>
                  <ThemeToggle />
                  <RetroSoundToggle />
                </div>
              </div>
            )}
          </header>

          <main className="flex min-h-0 w-full min-w-0 flex-1 flex-col bg-[var(--bg)]">
            <Outlet />
          </main>
          <footer className="hidden shrink-0 border-t border-dashed border-[var(--border)] bg-[var(--bg)] py-5 text-center text-xs text-[var(--text-muted)] sm:block">
            <div className="mx-auto max-w-[min(1200px,100%)] px-4 sm:px-5">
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
