import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import WhyKotaCarSection from '../components/WhyKotaCarSection'
import CategoriesSection from '../components/CategoriesSection'
import HowItWorksSection from '../components/HowItWorksSection'
import MobileAppSection from '../components/MobileAppSection'
import PartnersSection from '../components/PartnersSection'
import FAQSection from '../components/FAQSection'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'
import PartnersMarqueeSection from '../components/PartnersMarqueeSection'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <WhyKotaCarSection />
        <CategoriesSection />
        <HowItWorksSection />
        <MobileAppSection />
        <PartnersSection />
        <FAQSection />
        <ContactSection />
      </main>
      <PartnersMarqueeSection />
      <Footer />
    </>
  )
}