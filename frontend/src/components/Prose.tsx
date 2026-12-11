import { useMemo, type ReactNode } from 'react'

const inlineText = (text: string) =>
  text.split(/(\*\*[^*\n]+\*\*|\*[^*\n]+\*|`[^`\n]+`)/g).map((part, i) => {
    if (i % 2 === 0) return part
    if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    return <em key={i}>{part.slice(1, -1)}</em>
  })

const heading = /^ {0,3}#{1,6}\s+(.+)$/
const bullet = /^ {0,3}[-*+]\s+(.+)$/

function renderBlocks(content: string) {
  const blocks: ReactNode[] = []
  const parts = content.replace(/\r\n/g, '\n').split(/(```[\s\S]*?```)/g)

  for (const [partIndex, part] of parts.entries()) {
    if (partIndex % 2 === 1) {
      const inside = part.slice(3, -3)
      const code = inside.slice(inside.indexOf('\n') + 1).replace(/\n$/, '')
      blocks.push(<pre key={blocks.length}><code>{code}</code></pre>)
      continue
    }

    const lines = part.split('\n')
    let i = 0
    while (i < lines.length) {
      const line = lines[i++]
      if (!line.trim()) continue

      const title = line.match(heading)
      if (title) {
        blocks.push(<h3 key={blocks.length}>{inlineText(title[1])}</h3>)
        continue
      }

      const item = line.match(bullet)
      if (item) {
        const items = [item[1]]
        while (i < lines.length) {
          const next = lines[i].match(bullet)
          if (!next) break
          items.push(next[1])
          i++
        }
        blocks.push(<ul key={blocks.length}>{items.map((text, n) => <li key={n}>{inlineText(text)}</li>)}</ul>)
        continue
      }

      const paragraph = [line]
      while (i < lines.length && lines[i].trim() && !heading.test(lines[i]) && !bullet.test(lines[i])) {
        paragraph.push(lines[i++])
      }
      blocks.push(<p key={blocks.length}>{inlineText(paragraph.join('\n'))}</p>)
    }
  }
  return blocks
}

export default function Prose({ content }: { content: string }) {
  return useMemo(() => renderBlocks(content), [content])
}
