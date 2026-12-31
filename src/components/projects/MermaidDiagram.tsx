"use client"

import { useEffect, useId, useState } from "react"
import { AlertTriangle, Code2, Eye } from "lucide-react"

interface MermaidDiagramProps {
  chart: string
}

let mermaidInitialized = false

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const reactId = useId()
  const renderId = `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`
  const [svg, setSvg] = useState<string>("")
  const [error, setError] = useState<string | null>(null)
  const [showSource, setShowSource] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function renderDiagram() {
      try {
        const mermaid = (await import("mermaid")).default

        if (!mermaidInitialized) {
          mermaid.initialize({
            startOnLoad: false,
            securityLevel: "strict",
            theme: "base",
            themeVariables: {
              background: "#FFFFFF",
              primaryColor: "#FCE7F3",
              primaryTextColor: "#18181B",
              primaryBorderColor: "#EC4899",
              lineColor: "#71717A",
              secondaryColor: "#FAFAFA",
              secondaryBorderColor: "#E4E4E7",
              tertiaryColor: "#F4F4F5",
              noteBkgColor: "#FDF2F8",
              noteTextColor: "#18181B",
              noteBorderColor: "#FBCFE8",
              fontFamily: "Inter, system-ui, sans-serif",
            },
          })
          mermaidInitialized = true
        }

        const { svg: renderedSvg } = await mermaid.render(
          renderId,
          chart.trim()
        )
        if (!cancelled) {
          setSvg(renderedSvg)
          setError(null)
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to render diagram"
          )
          setSvg("")
        }
      }
    }

    renderDiagram()

    return () => {
      cancelled = true
    }
  }, [chart, renderId])

  if (error) {
    return (
      <div className="my-5 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-700">
            <AlertTriangle className="h-3.5 w-3.5" />
            Mermaid diagram could not be rendered
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
            mermaid
          </span>
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
          <code>{chart}</code>
        </pre>
      </div>
    )
  }

  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg)]">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
          Diagram
        </span>
        <button
          type="button"
          onClick={() => setShowSource((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--brand-accent)] hover:text-[var(--text-primary)]"
        >
          {showSource ? (
            <>
              <Eye className="h-3 w-3 text-[var(--brand-accent)]" />
              View Diagram
            </>
          ) : (
            <>
              <Code2 className="h-3 w-3 text-[var(--brand-accent)]" />
              Source
            </>
          )}
        </button>
      </div>

      {showSource ? (
        <pre className="overflow-x-auto bg-[var(--bg-secondary)] p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
          <code>{chart}</code>
        </pre>
      ) : svg ? (
        <div
          className="overflow-x-auto p-4 sm:p-6 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <div className="flex min-h-[140px] items-center justify-center p-6">
          <div className="skeleton-bar h-24 w-full max-w-md" />
        </div>
      )}
    </figure>
  )
}
