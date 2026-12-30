import { useState } from 'react'
import {
  acquisitionRows,
  figureAssets,
  protocolRows,
  scenes,
  splitRows,
  views,
} from '../data/dataset.js'
import DataTable from './DataTable.jsx'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'

function DatasetOverview() {
  return (
    <Reveal className="overview-grid">
      <div className="overview-copy prose">
        <p className="lead">
          AISHELL8-RealScene captures conversational Mandarin where real speech systems must work:
          around other people, environmental sound, changing viewpoints, and natural interference.
        </p>
        <p>
          Foreground speakers (F-speakers) are the target participants. They converse with one
          another or interact with an intelligent device, while background speakers (B-speakers)
          stand behind them and introduce activities such as speech, phone calls, queuing, and
          walking.
        </p>
        <p>
          The P1-P5 protocols cover single-speaker interaction, multi-speaker dialogue,
          overlapping speech, and interference. The ratio of overlapping-speech segments to all speech segments is about 25%.
        </p>
      </div>
      <dl className="collection-model">
        <div><dt>Collection</dt><dd>Approximately 40-minute recording sessions</dd></div>
        <div><dt>Participants</dt><dd>1-5 F-speakers and 1-5 B-speakers</dd></div>
        <div><dt>Environments</dt><dd>Two indoor and three outdoor locations</dd></div>
        <div><dt>Modalities</dt><dd>Near-field audio, far-field array audio, and RGB video</dd></div>
      </dl>
    </Reveal>
  )
}

function SceneGallery() {
  return (
    <div className="subsection" id="recording-scenes">
      <Reveal className="subsection-heading">
        <p className="section-index">2.1 / Recording scenes</p>
        <h3>Five locations, deliberately outside the studio.</h3>
        <p>Each location contributes distinct acoustic and visual conditions to the same corpus.</p>
      </Reveal>
      <div className="scene-grid">
        {scenes.map((scene, index) => (
          <Reveal as="figure" className={`scene-card scene-card--${index + 1}`} delay={index * 55} key={scene.id}>
            <img
              src={scene.image}
              alt={`AISHELL8-RealScene recording participants at the ${scene.name.toLowerCase()} location`}
              style={{ objectPosition: scene.position }}
              loading="lazy"
            />
            <figcaption>
              <div>
                <span className="scene-id">{scene.id}</span>
                <h4>{scene.name}</h4>
                <p>{scene.descriptor}</p>
              </div>
              <dl>
                <div><dt>Setting</dt><dd>{scene.setting}</dd></div>
                <div><dt>Hours</dt><dd>{scene.hours}</dd></div>
                <div><dt>F-speakers</dt><dd>{scene.speakers}</dd></div>
              </dl>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

function RecordingSetup() {
  return (
    <div className="subsection" id="recording-setup">
      <Reveal className="subsection-heading subsection-heading--split">
        <div>
          <p className="section-index">2.2 / Recording setup</p>
          <h3>Synchronized capture across space and modality.</h3>
        </div>
        <p>
          The acquisition setup combines close-talking microphones, a circular microphone array,
          and three cameras positioned across the scene.
        </p>
      </Reveal>
      <div className="setup-grid">
        <Reveal as="figure" className="scientific-figure scientific-figure--schematic">
          <div className="figure-canvas">
            <img
              src={figureAssets.setupSchematic}
              alt="Schematic showing foreground and background speakers, close-talking microphones, a 16-microphone array, three cameras, distances, and camera angles"
              loading="lazy"
            />
          </div>
          <figcaption>
            <span>Recording geometry</span>
            Source schematic, separated from the publication panel for web presentation.
          </figcaption>
        </Reveal>
        <Reveal as="figure" className="scientific-figure scientific-figure--scene" delay={90}>
          <div className="figure-canvas">
            <img
              src={figureAssets.hotelRecordingScene}
              alt="Annotated hotel recording scene showing foreground speakers, background speakers, microphones, cameras, sound card, computer, and microphone array"
              loading="lazy"
            />
          </div>
          <figcaption>
            <span>Hotel deployment</span>
            Annotated source photograph showing the system in a real indoor location.
          </figcaption>
        </Reveal>
      </div>
      <Reveal className="acquisition-comparison">
        <div className="comparison-heading">
          <span>Acquisition</span>
          <span>Released data</span>
        </div>
        {acquisitionRows.map((row, index) => (
          <div className="comparison-row" key={row.acquisition}>
            <div><span>{String(index + 1).padStart(2, '0')}</span><p>{row.acquisition}</p></div>
            <div><p>{row.release}</p></div>
          </div>
        ))}
      </Reveal>
    </div>
  )
}

function MultiView() {
  const [activeView, setActiveView] = useState('D1')

  return (
    <div className="subsection" id="multi-view">
      <Reveal className="subsection-heading subsection-heading--split">
        <div>
          <p className="section-index">2.3 / Synchronized views</p>
          <h3>One park group, seen from D0, D1, and D2.</h3>
        </div>
        <p>
          The three frames below show the same recording group. Camera views are identified as
          left, center, and right in the released dataset.
        </p>
      </Reveal>
      <div className="view-tabs" role="tablist" aria-label="Camera views">
        {views.map((view) => (
          <button
            type="button"
            role="tab"
            aria-selected={activeView === view.id}
            aria-controls={`panel-${view.id}`}
            id={`tab-${view.id}`}
            key={view.id}
            onClick={() => setActiveView(view.id)}
          >
            {view.id} <span>{view.label}</span>
          </button>
        ))}
      </div>
      <div className="view-grid">
        {views.map((view) => (
          <Reveal
            as="figure"
            className={`view-frame ${activeView === view.id ? 'is-active' : ''}`}
            key={view.id}
          >
            <div
              id={`panel-${view.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${view.id}`}
            >
              <img src={view.image} alt={view.alt} loading="lazy" />
            </div>
            <figcaption><strong>{view.id}</strong><span>{view.label}</span></figcaption>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

function Protocols() {
  return (
    <div className="subsection" id="protocols">
      <Reveal className="subsection-heading">
        <p className="section-index">2.4 / Interaction protocols</p>
        <h3>P1-P5 structure foreground dialogue and background interference.</h3>
      </Reveal>
      <Reveal>
        <DataTable
          label="P1 to P5 interaction protocol configurations"
          columns={['Protocol', 'F-speakers', 'B-speakers', 'Behavior']}
          rows={protocolRows}
          className="protocol-table"
        />
      </Reveal>
    </div>
  )
}

function Statistics() {
  const locationRows = scenes.map((scene) => [
    scene.id,
    scene.name,
    scene.setting,
    scene.hours,
    String(scene.speakers),
    String(scene.groups),
  ])
  locationRows.push(['Total', '-', '-', '102.19', '171', '70'])

  return (
    <div className="subsection" id="statistics">
      <Reveal className="subsection-heading subsection-heading--split">
        <div>
          <p className="section-index">2.5 / Dataset statistics</p>
          <h3>A balanced corpus across locations and speakers.</h3>
        </div>
        <p>
          Train, Dev, and Eval share all five locations, with no foreground-speaker or session overlap
          between splits. The full corpus contains 86 male and 85 female foreground speakers.
        </p>
      </Reveal>

      <Reveal className="table-block">
        <h4>Location profile</h4>
        <DataTable
          label="Dataset statistics by location"
          columns={['ID', 'Location', 'Environment', 'Duration (h)', 'F-speakers', 'Groups']}
          rows={locationRows}
        />
      </Reveal>

      <Reveal className="table-block">
        <h4>Dataset split</h4>
        <DataTable
          label="Train, development, and evaluation split statistics"
          columns={['Split', 'Duration (h)', 'Sessions', 'Groups', 'F-speakers', 'Male', 'Female']}
          rows={splitRows}
        />
      </Reveal>

      <div className="statistics-grid">
        {figureAssets.statistics.map((figure, index) => (
          <Reveal as="figure" className="stat-figure" delay={(index % 2) * 60} key={figure.title}>
            <div className="stat-figure-image">
              <img src={figure.image} alt={figure.alt} loading="lazy" />
            </div>
            <figcaption><span>{String(index + 1).padStart(2, '0')}</span>{figure.title}</figcaption>
          </Reveal>
        ))}
      </div>
      <p className="figure-note">
        Age-bin counts are presented only in the source chart because exact textual counts are not
        provided in the approved source documents.
      </p>
    </div>
  )
}

export default function AboutSection() {
  return (
    <section className="section section--about" id="about" aria-labelledby="about-title">
      <div className="container">
        <Reveal>
          <SectionHeader
            id="about-title"
            index="01 / About"
            title="Real conversations. Real environments. Synchronized evidence."
            description="AISHELL8-RealScene connects authentic collection conditions with a documented protocol and a practical multimodal release."
          />
        </Reveal>
        <DatasetOverview />
        <SceneGallery />
        <RecordingSetup />
        <MultiView />
        <Protocols />
        <Statistics />
      </div>
    </section>
  )
}
