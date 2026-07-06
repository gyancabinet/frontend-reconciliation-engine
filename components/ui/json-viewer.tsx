import { cn } from "@/lib/utils"

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}

const TOKEN_PATTERN =
  /("(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\btrue\b|\bfalse\b|\bnull\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g

function highlightJson(json: string) {
  return json.replace(TOKEN_PATTERN, (match) => {
    let className = "text-amber-600 dark:text-amber-400" // number
    if (match.startsWith('"')) {
      className = match.endsWith(":")
        ? "text-sky-600 dark:text-sky-400" // key
        : "text-emerald-600 dark:text-emerald-400" // string
    } else if (match === "true" || match === "false") {
      className = "text-violet-600 dark:text-violet-400"
    } else if (match === "null") {
      className = "text-zinc-500 dark:text-zinc-400"
    }
    return `<span class="${className}">${match}</span>`
  })
}

export function JsonViewer({
  data,
  className,
}: {
  data: unknown
  className?: string
}) {
  const formatted = JSON.stringify(data, null, 2) ?? "null"
  const html = highlightJson(escapeHtml(formatted))

  return (
    <pre
      className={cn(
        "overflow-auto rounded-lg bg-zinc-950 p-4 font-mono text-xs leading-relaxed dark:bg-black/60",
        className
      )}
    >
      <code
        className="text-zinc-100"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </pre>
  )
}
