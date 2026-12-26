import { domMax, LazyMotion, MotionConfig } from 'framer-motion';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Features } from '@/components/sections/Features';
import { Hero } from '@/components/sections/Hero';
import { Preview } from '@/components/sections/Preview';
import { Pricing } from '@/components/sections/Pricing';
import { Steps } from '@/components/sections/Steps';
import { useTheme } from '@/hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <LazyMotion features={domMax} strict>
      {/* reducedMotion="user": Framer desactiva transforms y layout animations si el SO lo pide. */}
      <MotionConfig reducedMotion="user">
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>

        <Header theme={theme} onToggleTheme={toggleTheme} />

        <main id="contenido">
          <Hero />
          <Features />
          <Preview />
          <Steps />
          <Pricing />
        </main>

        <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}
