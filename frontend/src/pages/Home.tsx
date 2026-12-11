import { useEffect, useRef } from 'react'
import RepoInput from '../components/RepoInput'
import ThemeToggle from '../components/ThemeToggle'
import Brand from '../components/Brand'
import { useIngest } from '../hooks/useIngest'

interface HomeProps {
  onIndexed: (url: string, chunks: number) => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

export default function Home({ onIndexed, theme, onToggleTheme }: HomeProps) {
  const { ingest, pending, error, elapsed } = useIngest()
  const routeMap = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const diagram = routeMap.current
    if (!diagram || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.6) return
      diagram.classList.add('route-traced')
      observer.disconnect()
    }, { threshold: 0.6 })
    observer.observe(diagram)
    return () => observer.disconnect()
  }, [])
  const handleSubmit = async (url: string) => {
    const result = await ingest(url)
    if (result) onIndexed(url, result.chunks_stored)
  }

  return (
    <div className="home">
      <a className="skip-link" href="#repo-url">Skip to repository input</a>
      <header className="home-head">
        <Brand />
        <div className="header-actions">
          <a href="https://github.com/Luimoe05/repo-ai" target="_blank" rel="noopener noreferrer">Source code <span aria-hidden="true">↗</span></a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </header>
      <main className="home-layout" id="workspace" tabIndex={-1}>
        <div className="home-entry">
          <div className="home-intro">
            <h1>Understand the code you inherit.</h1>
            <p className="intro-note">Bring a public GitHub repository. Ask how it works and get answers grounded in the source.</p>
          </div>
          <section className="home-workspace" aria-label="Open a repository">
            <RepoInput onSubmit={handleSubmit} pending={pending} error={error} elapsed={elapsed} />
          </section>
        </div>
        <figure className="example-answer">
          <figcaption className="example-caption">
            <span>Example answer</span>
            <code>Luimoe05/repo-ai</code>
          </figcaption>
          <div className="example-copy">
            <h2>Where is the API created?</h2>
            <p>The backend creates a FastAPI application in <code>main.py</code> and registers two routers with it.</p>
          </div>
          <div ref={routeMap} className="route-map" aria-label="The FastAPI app serves the ingest and query endpoints" role="img">
            <span className="route-root">app</span>
            <div className="route-branches">
              <code>/ingest</code>
              <code>/query</code>
            </div>
          </div>
          <div className="example-source">
            <span>Source</span>
            <a href="https://github.com/Luimoe05/repo-ai/blob/main/backend/main.py" target="_blank" rel="noopener noreferrer"><code>backend/main.py</code> <span aria-hidden="true">↗</span></a>
          </div>
        </figure>
      </main>
      <footer className="home-foot"><p>Built by <a href="https://www.luismoreno.space" target="_blank" rel="noopener noreferrer">Luis-Angel Moreno <span aria-hidden="true">↗</span></a></p></footer>
    </div>
  )
}
