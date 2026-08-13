import Hero from '../../components/landing/Hero.jsx';
import SocialProof from '../../components/landing/SocialProof.jsx';
import Features from '../../components/landing/Features.jsx';
import HowItWorks from '../../components/landing/HowItWorks.jsx';
import ProductPreview from '../../components/landing/ProductPreview.jsx';
import MultiMenu from '../../components/landing/MultiMenu.jsx';
import QRSection from '../../components/landing/QRSection.jsx';
import AnalyticsSection from '../../components/landing/AnalyticsSection.jsx';
import Pricing from '../../components/landing/Pricing.jsx';
import FAQ from '../../components/landing/FAQ.jsx';
import FinalCTA from '../../components/landing/FinalCTA.jsx';

export default function Landing() {
  return (
    <>
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <ProductPreview />
      <MultiMenu />
      <QRSection />
      <AnalyticsSection />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </>
  );
}
