function parseArgs(input: string): string[] {
  const args: string[] = []
  const pattern = /"([^"]*)"|'([^']*)'|(\S+)/g
  let match: RegExpExecArray | null
  while ((match = pattern.exec(input)) !== null) {
    args.push(match[1] ?? match[2] ?? match[3] ?? "")
  }
  return args
}

export function expandCommandTemplate(template: string, raw: string): string {
  const argsText = raw.trim()
  const positions = Array.from(template.matchAll(/\$(\d+)/g), (match) => Number(match[1]))
  const hasArguments = template.includes("$ARGUMENTS")
  const hasPositional = positions.length > 0

  if (!hasArguments && !hasPositional) {
    return argsText ? `${template.replace(/\s*$/, "")}\n\n${argsText}` : template
  }

  const highest = positions.reduce((max, value) => Math.max(max, value), 0)
  const args = parseArgs(argsText)
  let text = template.replace(/\$ARGUMENTS/g, argsText)

  if (highest > 0) {
    text = text.replace(/\$(\d+)/g, (_match, rawIndex: string) => {
      const index = Number(rawIndex)
      if (index <= 0 || index > highest) return ""
      if (index < highest) return args[index - 1] ?? ""
      return args.slice(index - 1).join(" ")
    })
  }

  return text
}
