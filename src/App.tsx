import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import Header from './components/Header';
import Hero from './components/Hero';
import AgentDemo from './components/AgentDemo';
import Capabilities from './components/Capabilities';
import Work from './components/Work';
import Experience from './components/Experience';
import Writing from './components/Writing';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const { theme, toggle } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <Header theme={theme} toggleTheme={toggle} />
      <main>
        <Hero />
        <AgentDemo />
        <Capabilities />
        <Work />
        <Experience />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
