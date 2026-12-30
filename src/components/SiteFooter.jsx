import { datasetUrl } from '../data/dataset.js'
import { publication } from '../data/publication.js'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <a className="brand brand--footer" href="#top" aria-label="Back to top">
            <span className="brand-mark" aria-hidden="true">A8</span>
            <span>AISHELL8-RealScene</span>
          </a>
          <p>A public Mandarin audio-visual conversational corpus.</p>
        </div>
        <div className="footer-links">
          <a href={datasetUrl} target="_blank" rel="noreferrer">Dataset</a>
          <a href={publication.url} target="_blank" rel="noreferrer">Paper</a>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  )
}
