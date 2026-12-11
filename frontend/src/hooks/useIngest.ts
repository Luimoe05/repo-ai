import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { ingestRepo } from '../api/client'
import { describeIngestError } from '../api/errors'
import type { IngestResponse } from '../types'

export function useIngest() {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const controller = useRef<AbortController | null>(null)

  /* Elapsed time is the only progress figure we actually have — the backend
     clones, parses, and embeds in a single request. Better an honest clock
     than a progress bar that invents its own percentages. */
  useEffect(() => {
    if (!pending) return
    const started = Date.now()
    const tick = setInterval(() => setElapsed(Math.floor((Date.now() - started) / 1000)), 1000)
    return () => clearInterval(tick)
  }, [pending])

  useEffect(() => () => controller.current?.abort(), [])

  const ingest = async (url: string): Promise<IngestResponse | null> => {
    if (controller.current) return null
    const request = new AbortController()
    controller.current = request

    setElapsed(0)
    setPending(true)
    setError(null)
    try {
      return await ingestRepo(url, request.signal)
    } catch (e) {
      if (axios.isCancel(e)) return null
      setError(describeIngestError(e))
      return null
    } finally {
      controller.current = null
      if (!request.signal.aborted) setPending(false)
    }
  }

  return { ingest, pending, error, elapsed }
}
