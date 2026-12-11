import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { queryRepo } from '../api/client'
import { describeQueryError } from '../api/errors'
import type { Exchange } from '../types'

const HISTORY_KEY = 'repoai:questions'

function restoreHistory(repoUrl: string): Exchange[] {
  try {
    const saved = JSON.parse(sessionStorage.getItem(HISTORY_KEY) ?? 'null')
    if (saved?.repoUrl !== repoUrl || !Array.isArray(saved.exchanges)) return []
    return saved.exchanges.filter((x: Exchange, i: number) =>
      x && typeof x.id === 'string' && x.n === i + 1 && typeof x.question === 'string'
      && (typeof x.answer === 'string' || x.answer === null)
      && (typeof x.error === 'string' || x.error === null)
    ).map((x: Exchange, i: number) => ({
      ...x, n: i + 1,
      error: x.answer || x.error ? x.error : 'The page was reloaded before the answer arrived.',
    }))
  } catch {
    return []
  }
}

export function useQuery(repoUrl: string) {
  const [exchanges, setExchanges] = useState<Exchange[]>(() => restoreHistory(repoUrl))
  useEffect(() => {
    try {
      sessionStorage.setItem(HISTORY_KEY, JSON.stringify({ repoUrl, exchanges }))
    } catch { /* Browsers with restricted storage can still ask questions. */ }
  }, [repoUrl, exchanges])
  const [pending, setPending] = useState(false)
  const controller = useRef<AbortController | null>(null)
  useEffect(() => () => controller.current?.abort(), [])

  const run = async (id: string, question: string) => {
    const request = new AbortController()
    controller.current = request
    setPending(true)
    try {
      const { answer } = await queryRepo(question, undefined, request.signal, repoUrl)
      if (typeof answer !== 'string' || !answer.trim()) {
        setExchanges(prev => prev.map(x => x.id === id ? { ...x, error: 'No answer came back. Please try again.' } : x))
        return
      }
      setExchanges(prev => prev.map(x => (x.id === id ? { ...x, answer, error: null } : x)))
    } catch (e) {
      if (axios.isCancel(e)) return
      const error = describeQueryError(e)
      setExchanges(prev => prev.map(x => (x.id === id ? { ...x, error } : x)))
    } finally {
      if (controller.current === request) {
        controller.current = null
        setPending(false)
      }
    }
  }

  const ask = async (question: string) => {
    if (controller.current || !question.trim()) return
    const id = crypto.randomUUID()
    const trimmed = question.trim()
    setExchanges(prev => [...prev, { id, n: prev.length + 1, question: trimmed, answer: null, error: null }])
    await run(id, trimmed)
  }

  const retry = async (id: string) => {
    if (controller.current) return
    const target = exchanges.find(x => x.id === id)
    if (!target || target.answer) return
    setExchanges(prev => prev.map(x => (x.id === id ? { ...x, error: null } : x)))
    await run(id, target.question)
  }

  return { exchanges, ask, retry, pending }
}
