import { useEffect, useRef } from 'react'
import type { Exchange } from '../types'

interface ContentsRailProps {
  exchanges: Exchange[]
  activeId: string | null
  onJump: (id: string) => void
}

/** The document's table of contents, written as the reader asks. Section
 *  numbers are real structure here — they order the document and index the
 *  jump targets — not ornament. */
export default function ContentsRail({ exchanges, activeId, onJump }: ContentsRailProps) {
  const railRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    const revealCurrent = () => {
      rail.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }
    revealCurrent()
    const observer = new ResizeObserver(revealCurrent)
    observer.observe(rail)
    return () => observer.disconnect()
  }, [activeId])
  return (
    <nav ref={railRef} className="rail" aria-label="Your questions">
      <p className="label rail-label">Your questions</p>
      <ul className="rail-list">
        {exchanges.map(x => (
          <li key={x.id}>
            <button
              className="rail-entry"
              title={x.question}
              aria-current={activeId === x.id}
              onClick={() => onJump(x.id)}
            >
              <span className="rail-num" aria-hidden="true">{String(x.n).padStart(2, '0')}</span>
              <span className="rail-text">{x.question}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
