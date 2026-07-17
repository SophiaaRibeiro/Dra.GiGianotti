import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Treatments } from '@/components/sections/Treatments';
import { BeforeAfter } from '@/components/sections/BeforeAfter';
import { Differentials } from '@/components/sections/Differentials';
import { Testimonials } from '@/components/sections/Testimonials';
import { FAQ } from '@/components/sections/FAQ';
import { Location } from '@/components/sections/Location';
import { CTA } from '@/components/sections/CTA';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/ui/FloatingWhatsApp';
import { LoadingScreen } from '@/components/ui/LoadingScreen';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background w-full overflow-x-hidden selection:bg-primary/20">
      <LoadingScreen />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Treatments />
        <BeforeAfter />
        <Differentials />
        <Testimonials />
        <div id="faq">
          <FAQ />
        </div>
        <Location />
        <CTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
