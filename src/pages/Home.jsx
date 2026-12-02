import Hero from '../sections/Hero'
import CapabilityStrip from '../sections/CapabilityStrip'
import Services from '../sections/Services'
import RestaurantShowcase from '../sections/RestaurantShowcase'
import Demos from '../sections/Demos'
import Portfolio from '../sections/Portfolio'
import Process from '../sections/Process'
import WhyNexora from '../sections/WhyNexora'
import About from '../sections/About'
import Testimonials from '../sections/Testimonials'
import Pricing from '../sections/Pricing'
import Contact from '../sections/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <CapabilityStrip />
      <Services />
      <RestaurantShowcase />
      <Demos />
      <Portfolio />
      <Process />
      <WhyNexora />
      <About />
      <Testimonials />
      <Pricing />
      <Contact />
    </>
  )
}
