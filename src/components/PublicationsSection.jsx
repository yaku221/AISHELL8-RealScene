import { useState } from 'react'
import { publication } from '../data/publication.js'
import { CopyIcon, ExternalIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  const copied = document.execCommand('copy')
  document.body.removeChild(area)
  if (!copied) throw new Error('Copy command was unavailable')
}

export default function PublicationsSection() {
  const [copyStatus, setCopyStatus] = useState('')

  const handleCopy = async () => {
    try {
      await copyText(publication.bibtex)
      setCopyStatus('BibTeX copied')
    } catch {
      setCopyStatus('Copy failed. Select the BibTeX text to copy it manually.')
    }
  }

  return (
    <section className="section publications-section" id="publications" aria-labelledby="publications-title">
      <div className="container">
        <Reveal>
          <SectionHeader
            id="publications-title"
            index="03 / Publications"
            title="Reference publication"
            description="The accompanying paper introduces AISHELL8-RealScene in the context of robust audio-visual speech recognition."
          />
        </Reveal>
        <div className="publication-grid">
          <Reveal as="article" className="publication-record">
            <span className="publication-year">{publication.year}</span>
            <h3>{publication.title}</h3>
            <p>{publication.authors}</p>
            <a href={publication.url} target="_blank" rel="noreferrer">
              Read on arXiv <ExternalIcon />
            </a>
          </Reveal>
          <Reveal className="bibtex-panel" delay={90}>
            <div className="bibtex-toolbar">
              <span>BibTeX</span>
              <button type="button" onClick={handleCopy}>
                <CopyIcon /> Copy BibTeX
              </button>
            </div>
            <pre tabIndex="0"><code>{publication.bibtex}</code></pre>
            <p className="copy-status" aria-live="polite">{copyStatus}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
