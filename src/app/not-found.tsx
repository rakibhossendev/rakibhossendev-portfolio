import Link from "next/link"
import { Home, AlertTriangle } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg)] px-4 text-center">
      <div className="flex flex-col items-center gap-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--brand-secondary)]">
          <AlertTriangle className="h-8 w-8 text-[var(--brand-accent)]" />
        </div>
        <div>
          <h1 className="font-heading text-6xl font-extrabold text-[var(--brand-accent)]">
            404
          </h1>
          <p className="mt-2 text-xl font-semibold text-[var(--text-primary)]">
            Page not found
          </p>
          <p className="mt-2 text-[var(--text-secondary)]">
            The page you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
        <Link
          href="/"
          className="flex items-center gap-2 rounded-xl bg-[var(--brand-accent)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover)]"
        >
          <Home className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </div>
  )
}
