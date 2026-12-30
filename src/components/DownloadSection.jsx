import { datasetUrl, namingPatterns } from '../data/dataset.js'
import { ExternalIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function DownloadSection() {
  return (
    <section className="section download-section" id="download" aria-labelledby="download-title">
      <div className="container">
        <Reveal className="download-intro">
          <p className="section-index">02 / Download</p>
          <div>
            <h2 id="download-title">Access the corpus through Hugging Face.</h2>
            <p>
              AISHELL8-RealScene is distributed as a gated dataset for academic and
              non-commercial research. Apply with an institutional email address and accept the
              dataset license terms on the dataset page.
            </p>
          </div>
          <a className="button button--light" href={datasetUrl} target="_blank" rel="noreferrer">
            Open dataset <ExternalIcon />
          </a>
        </Reveal>

        <Reveal className="access-grid">
          <div className="license-statement">
            <span>License</span>
            <strong>CC BY-NC-SA 4.0</strong>
            <p>Academic and non-commercial research use, subject to the published license terms.</p>
          </div>
          <dl className="release-summary">
            <div><dt>Far-field</dt><dd>8-channel WAV / 16 kHz</dd></div>
            <div><dt>Near-field</dt><dd>Single-channel WAV / 16 kHz</dd></div>
            <div><dt>Video</dt><dd>256x256 AVI / 25 fps / D0-D2</dd></div>
            <div><dt>Alignment</dt><dd>TextGrid transcription</dd></div>
          </dl>
        </Reveal>

        <Reveal>
          <details className="naming-disclosure">
            <summary>
              <span>Data Format &amp; Naming</span>
              <span className="summary-hint">Show exact filename patterns</span>
            </summary>
            <div className="naming-content">
              <p>
                Released files use structured session fields for location, speakers, group,
                permutation, modality, view, and channel or speaker identity.
              </p>
              <div className="pattern-list">
                {namingPatterns.map((pattern) => (
                  <div key={pattern.label}>
                    <h3>{pattern.label}</h3>
                    <pre><code>{pattern.value}</code></pre>
                  </div>
                ))}
              </div>
            </div>
          </details>
        </Reveal>
      </div>
    </section>
  )
}
