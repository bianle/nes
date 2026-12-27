import { Fragment } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { ExternalLink } from 'pixelarticons/react/ExternalLink.js'
import { Search } from 'pixelarticons/react/Search.js'
import SimpleBar from 'simplebar-react'
import { PixelPadIcon } from '../components/PixelArt'
import RetroSoundToggle from '../components/RetroSoundToggle'
import { useGlobalSearch } from '../context/GlobalSearchContext'

const footerLinks = [
  { label: '游戏库', to: '/' },
  { label: '关于', to: '/about' },
  { label: '博客', href: 'https://bianle.me' },
] as const

export default function AppLayout() {
  const { isOpen, open, close } = useGlobalSearch()

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col bg-[var(--bg)] text-left">
      <SimpleBar className="h-full min-h-0 w-full flex-1">
        <div className="flex min-h-[100svh] flex-col">
          <header className="sticky top-0 z-20 shrink-0 border-b-2 border-[var(--border)] bg-[var(--bg)]">
            <div className="h-1 w-full bg-[repeating-linear-gradient(90deg,var(--accent)_0_18px,var(--gold)_18px_36px)]" />
            <div className="mx-auto flex h-14 w-full max-w-[min(1240px,100%)] items-center gap-2 px-4 sm:gap-4 sm:px-5">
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
              <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  className={`inline-flex h-8 min-h-8 shrink-0 items-center gap-1.5 border-2 px-2 text-xs leading-none shadow-[2px_2px_0_var(--gold)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:gap-2 sm:px-2.5 ${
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
                  <Search className="size-6 shrink-0" aria-hidden />
                  <span className="hidden select-none text-xs leading-none sm:inline">
                    Ctrl K
                  </span>
                </button>
                <RetroSoundToggle />
              </div>
            </div>
          </header>

          <main className="flex min-h-0 w-full min-w-0 flex-1 flex-col bg-[var(--bg)]">
            <Outlet />
          </main>
          <footer className="shrink-0 border-t border-dashed border-[var(--border)] bg-[var(--bg)] py-5 text-center text-xs text-[var(--text-muted)]">
            <div className="mx-auto w-full max-w-[min(1240px,100%)] px-4 sm:px-5">
              <p className="m-0 flex flex-wrap items-center justify-center gap-3 leading-relaxed">
                {footerLinks.map((link, index) => (
                  <Fragment key={link.label}>
                    {index > 0 && (
                      <span aria-hidden className="text-[var(--border)]">
                        /
                      </span>
                    )}
                    {'to' in link ? (
                      <Link
                        to={link.to}
                        className="pixel-ui tracking-[0.12em] no-underline transition-colors hover:text-[var(--accent)]"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener"
                        className="pixel-ui inline-flex items-center gap-1 tracking-[0.12em] no-underline transition-colors hover:text-[var(--accent)]"
                      >
                        {link.label}
                        <ExternalLink className="size-3 shrink-0" aria-hidden />
                      </a>
                    )}
                  </Fragment>
                ))}
              </p>
            </div>
          </footer>
        </div>
      </SimpleBar>
    </div>
  )
}
