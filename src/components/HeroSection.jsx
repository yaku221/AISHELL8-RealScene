import { datasetUrl } from '../data/dataset.js'
import { publication } from '../data/publication.js'
import DriftWall from './DriftWall.jsx'
import { ArrowIcon, ExternalIcon } from './Icons.jsx'
import MetricRail from './MetricRail.jsx'
import Reveal from './Reveal.jsx'

export default function HeroSection() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <DriftWall />
      <div className="container hero-grid">
        <Reveal className="hero-copy">
          <h1 id="hero-title">
            AISHELL8-<span>RealScene</span>
          </h1>
          <p className="hero-subtitle">
            A public multi-scenario and multi-view audio-visual conversational corpus.
          </p>
          <p className="hero-description">
            Recorded in real indoor and outdoor environments, with synchronized near-field audio,
            far-field array audio, and three camera views for Mandarin speech research.
          </p>
          <div className="hero-actions">
            <a className="button button--primary" href={datasetUrl} target="_blank" rel="noreferrer">
              Download Dataset <ExternalIcon />
            </a>
            <a className="button button--secondary" href={publication.url} target="_blank" rel="noreferrer">
              View Publication <ArrowIcon />
            </a>
          </div>
        </Reveal>
      </div>
      <div className="container hero-metrics">
        <MetricRail />
      </div>
    </section>
  )
}
