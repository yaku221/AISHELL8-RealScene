import AboutSection from './components/AboutSection.jsx'
import AcknowledgementsSection from './components/AcknowledgementsSection.jsx'
import ApplicationsSection from './components/ApplicationsSection.jsx'
import DownloadSection from './components/DownloadSection.jsx'
import HeroSection from './components/HeroSection.jsx'
import PublicationsSection from './components/PublicationsSection.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import SiteHeader from './components/SiteHeader.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <DownloadSection />
        <PublicationsSection />
        <ApplicationsSection />
        <AcknowledgementsSection />
      </main>
      <SiteFooter />
    </>
  )
}
