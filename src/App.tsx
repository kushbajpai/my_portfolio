import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FocusAreas } from '@/components/portfolio-site/FocusAreas';
import { Guides } from '@/components/portfolio-site/Guides';
import { Hero } from '@/components/portfolio-site/Hero';
import { Stats } from '@/components/portfolio-site/Stats';
import { About } from '@/components/portfolio-site/About';
import { Skills } from '@/components/portfolio-site/Skills';
import { ExperienceTimeline } from '@/components/portfolio-site/ExperienceTimeline';
import { ProjectsGrid } from '@/components/portfolio-site/ProjectsGrid';
import { PersonalProjects } from '@/components/portfolio-site/PersonalProjects';
import { EducationAchievements } from '@/components/portfolio-site/EducationAchievements';
import { ContactSection } from '@/components/portfolio-site/ContactSection';

const App = () => (
  <div className="min-h-screen flex flex-col">
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:shadow-lg"
    >
      Skip to main content
    </a>
    <Header />
    <main id="main-content" className="flex-1" tabIndex={-1}>
      <Hero />
      <Stats />
      <FocusAreas />
      <About />
      <ProjectsGrid />
      <PersonalProjects />
      <ExperienceTimeline />
      <Skills />
      <Guides />
      <EducationAchievements />
      <ContactSection />
    </main>
    <Footer />
  </div>
);

export default App;
