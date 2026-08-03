import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { BackToTop } from './components/BackToTop';
import { CursorFollow } from './components/CursorFollow';
import { AmbientShapes } from './components/AmbientShapes';
import { WelcomeGame } from './components/WelcomeGame';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Work from './components/Work';
import Terminal from './components/Terminal';
import Contact from './components/Contact';

function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-ink-50 text-ink-900 dark:bg-ink-950 dark:text-ink-100">
        <AmbientShapes />
        <ScrollProgress />
        <CursorFollow />
        <WelcomeGame />
        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <Skills />
            <Experience />
            <Work />
            <Terminal />
            <Contact />
          </main>
          <Footer />
          <BackToTop />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
