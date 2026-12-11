import Brand from './Brand'
import ThemeToggle from './ThemeToggle'

interface DocHeaderProps {
  repoUrl: string
  chunks: number
  onReset: () => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

export default function DocHeader({ repoUrl, chunks, onReset, theme, onToggleTheme }: DocHeaderProps) {
  const repoName = repoUrl.replace(/\.git$/, '').split('/').slice(-2).join('/')

  return (
    <header className="doc-head">
      <Brand />
      <div className="doc-repo">
        <h1 className="doc-repo-name" title={repoName}>{repoName}</h1>
        {chunks > 0 && <span className="doc-chunks">{chunks.toLocaleString()} source passages indexed</span>}
      </div>
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      <button className="doc-reset" onClick={onReset}>Switch repo</button>
    </header>
  )
}
