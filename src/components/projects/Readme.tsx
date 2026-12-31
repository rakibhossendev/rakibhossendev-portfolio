import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import type { ReactNode } from "react"
import { createSlugger, nodeText } from "@/src/lib/markdown"
import type { RepoRef } from "@/src/lib/github"
import { CodeBlock } from "@/src/components/projects/CodeBlock"
import { MermaidDiagram } from "@/src/components/projects/MermaidDiagram"

interface ReadmeProps {
  markdown: string
  repo: RepoRef
  branch: string
}

const BLOB_BASE = (repo: RepoRef, branch: string) =>
  `https://github.com/${repo.owner}/${repo.repo}/blob/${branch}/`

const RAW_BASE = (repo: RepoRef, branch: string) =>
  `https://raw.githubusercontent.com/${repo.owner}/${repo.repo}/${branch}/`

function isAbsolute(href: string): boolean {
  return /^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("//")
}

function resolveUrl(href: string, base: string): string {
  try {
    return new URL(href, base).href
  } catch {
    return base
  }
}

/**
 * Renders a GitHub README as server-side React with GFM support,
 * Prism syntax highlighting for code blocks, and client-side Mermaid
 * diagram rendering for ```mermaid blocks.
 */
export function Readme({ markdown, repo, branch }: ReadmeProps) {
  const slug = createSlugger()
  const blobBase = BLOB_BASE(repo, branch)
  const rawBase = RAW_BASE(repo, branch)

  return (
    <div className="md-article">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h2 className="md-h2">{children}</h2>,
          h2: ({ children }) => (
            <h2 id={slug(children)} className="md-h2">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 id={slug(children)} className="md-h3">
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 id={slug(children)} className="md-h4">
              {children}
            </h4>
          ),
          a: ({ href = "", children }) => {
            if (href.startsWith("#")) {
              return (
                <a href={href} className="md-link md-anchor">
                  {children}
                </a>
              )
            }
            const url = isAbsolute(href) ? href : resolveUrl(href, blobBase)
            return (
              <a
                href={url}
                className="md-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {children}
              </a>
            )
          },
          img: ({ src, alt = "" }) => {
            const source = typeof src === "string" ? src : ""
            if (!source) return null
            const label = typeof alt === "string" ? alt : ""
            const url = isAbsolute(source) ? source : resolveUrl(source, rawBase)
            // eslint-disable-next-line @next/next/no-img-element -- README images point at arbitrary repo paths
            return <img src={url} alt={label} loading="lazy" />
          },
          pre: ({ children }) => {
            const child = Array.isArray(children) ? children[0] : children
            const className =
              child && typeof child === "object" && "props" in child
                ? ((child as { props?: { className?: string } }).props
                    ?.className ?? "")
                : ""
            const lang = /language-([\w+-]+)/.exec(className)?.[1]
            const rawNode =
              child && typeof child === "object" && "props" in child
                ? (child as { props?: { children?: ReactNode } }).props?.children
                : children
            const codeText = nodeText(rawNode)

            if (lang?.toLowerCase() === "mermaid") {
              return <MermaidDiagram chart={codeText} />
            }

            return <CodeBlock code={codeText} lang={lang} />
          },
          table: ({ children }) => (
            <div className="md-table-wrap">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  )
}
