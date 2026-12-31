import {
  siBetterauth,
  siBootstrap,
  siCss,
  siDocker,
  siExpress,
  siFlask,
  siGit,
  siGithub,
  siJavascript,
  siLinux,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siShadcnui,
  siSqlalchemy,
  siSqlite,
  siStripe,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons"

type SimpleIcon = { path: string; hex: string }

const icons: Record<string, SimpleIcon> = {
  typescript: siTypescript,
  python: siPython,
  javascript: siJavascript,
  react: siReact,
  reactjs: siReact,
  nodejs: siNodedotjs,
  nodedotjs: siNodedotjs,
  express: siExpress,
  expressjs: siExpress,
  nextjs: siNextdotjs,
  nextdotjs: siNextdotjs,
  flask: siFlask,
  tailwindcss: siTailwindcss,
  betterauth: siBetterauth,
  sqlalchemy: siSqlalchemy,
  sqlite: siSqlite,
  mysql: siMysql,
  postgresql: siPostgresql,
  mongodb: siMongodb,
  mongodbatlas: siMongodb,
  bootstrap: siBootstrap,
  css: siCss,
  stripe: siStripe,
  shadcnui: siShadcnui,
  git: siGit,
  github: siGithub,
  vercel: siVercel,
  docker: siDocker,
  linux: siLinux,
}

/**
 * Brand colors tuned for crisp contrast on pure white (`#FFFFFF`) surfaces.
 */
const colorOverrides: Record<string, string> = {
  nextjs: "#18181B",
  nextdotjs: "#18181B",
  flask: "#18181B",
  express: "#18181B",
  expressjs: "#18181B",
  github: "#18181B",
  vercel: "#18181B",
  shadcnui: "#18181B",
  betterauth: "#18181B",
  linux: "#18181B",
  javascript: "#CA8A04",
  mongodb: "#13AA52",
  mongodbatlas: "#00684A",
  tailwindcss: "#0284C7",
  react: "#0284C7",
  reactjs: "#0284C7",
  nodejs: "#16A34A",
  nodedotjs: "#16A34A",
}

function normalize(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "")
}

interface TechIconProps {
  name: string
  className?: string
}

export function TechIcon({ name, className = "h-4 w-4" }: TechIconProps) {
  const key = normalize(name)
  const icon = icons[key]

  if (!icon) {
    return (
      <span
        className={`flex items-center justify-center font-mono text-[10px] font-bold text-[var(--brand-accent)] ${className}`}
        aria-hidden="true"
      >
        {name.slice(0, 2).toUpperCase()}
      </span>
    )
  }

  const color = colorOverrides[key] ?? `#${icon.hex}`

  return (
    <svg
      viewBox="0 0 24 24"
      fill={color}
      role="img"
      aria-label={name}
      className={className}
    >
      <path d={icon.path} />
    </svg>
  )
}
