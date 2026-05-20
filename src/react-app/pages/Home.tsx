import Navbar from '@/react-app/components/Navbar';
import Hero from '@/react-app/components/Hero';
import Problem from '@/react-app/components/Problem';
import WhatIsIslamicBanking from '@/react-app/components/WhatIsIslamicBanking';
import WhyIndiaNeedsIt from '@/react-app/components/WhyIndiaNeedsIt';
import GlobalExamples from '@/react-app/components/GlobalExamples';
import Challenges from '@/react-app/components/Challenges';
import CallToAction from '@/react-app/components/CallToAction';
import Footer from '@/react-app/components/Footer';
import { AuroraBackground } from '@/react-app/components/ui/aurora-background';

export default function Home() {
  return (
    <AuroraBackground>
      <Navbar />
      <Hero />
      <Problem />
      <WhatIsIslamicBanking />
      <WhyIndiaNeedsIt />
      <GlobalExamples />
      <Challenges />
      <CallToAction />
      <Footer />
    </AuroraBackground>
  );
}
