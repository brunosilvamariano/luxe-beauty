import { Hero } from '@/sections/home/hero/hero';
import { Services } from '@/sections/home/services/services';
import { About } from '@/sections/home/about/about';
import { ServiceMarquee } from '@/sections/home/service-marquee/service-marquee';
import { Gallery } from '@/sections/home/gallery/gallery';
import Testimonials from '@/sections/home/testimonials/testimonials';
import { Faq } from '@/sections/home/faq/faq';
import { Contact } from '@/sections/home/contact/contact';
export default function Home() {
  return (
    <main id="conteudo" tabIndex={-1}>
      <Hero />
      <Services />
      <About />
      <ServiceMarquee />
      <Gallery />
      <Testimonials />
      <Faq />
      <Contact />
    </main>
  );
}
