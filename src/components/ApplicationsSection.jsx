import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'

const applications = [
  {
    title: 'Automatic Speech Recognition',
    short: 'ASR',
    description:
      'Research robust Mandarin recognition across near-field and far-field conditions, real environmental interference, and conversational speech.',
  },
  {
    title: 'Audio-Visual Speech Recognition',
    short: 'AVSR',
    description:
      'Study synchronized audio and three visual viewpoints for recognition under viewpoint variation, speaker interference, and changing acoustic conditions.',
  },
  {
    title: 'Speech & Multimodal Understanding',
    short: 'MM',
    description:
      'Explore conversational, overlapping, and multi-speaker audio-visual signals while retaining the temporal structure of realistic interaction.',
  },
]

export default function ApplicationsSection() {
  return (
    <section className="section applications-section" id="applications" aria-labelledby="applications-title">
      <div className="container">
        <Reveal>
          <SectionHeader
            id="applications-title"
            index="04 / Applications"
            title="Research directions grounded in realistic capture."
            description="The corpus supports work across speech recognition and multimodal understanding without prescribing a single downstream task."
          />
        </Reveal>
        <div className="application-list">
          {applications.map((application, index) => (
            <Reveal as="article" className="application-item" delay={index * 70} key={application.title}>
              <span className="application-number">0{index + 1}</span>
              <span className="application-short">{application.short}</span>
              <div>
                <h3>{application.title}</h3>
                <p>{application.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
