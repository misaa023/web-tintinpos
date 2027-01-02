import { domMax, LazyMotion, MotionConfig } from 'motion/react';
import { LeadRequestProvider } from '@/components/LeadRequestProvider';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { VerticalGuides } from '@/components/layout/VerticalGuides';
import { Features } from '@/components/sections/Features';
import { FinalCta } from '@/components/sections/FinalCta';
import { Hero } from '@/components/sections/Hero';
import { Preview } from '@/components/sections/Preview';
import { Pricing } from '@/components/sections/Pricing';
import { QrAlias } from '@/components/sections/QrAlias';
import { Steps } from '@/components/sections/Steps';
import { useTheme } from '@/hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <LazyMotion features={domMax} strict>
      {/* reducedMotion="user": Motion desactiva transforms y layout animations si el SO lo pide. */}
      <MotionConfig reducedMotion="user">
        <LeadRequestProvider>
          <a href="#contenido" className="skip-link">
            Saltar al contenido
          </a>

          <VerticalGuides />

          <Header theme={theme} onToggleTheme={toggleTheme} />

          <main id="contenido">
            <Hero />
            <Features />
            <QrAlias />
            <Preview />
            <Steps />
            <Pricing />
            <FinalCta />
          </main>

          <Footer />
        </LeadRequestProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
