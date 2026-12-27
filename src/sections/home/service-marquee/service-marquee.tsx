import LoopMarquee from '@/components/ui/loop-marquee';
import { serviceCatalog } from '@/sections/home/services/services.content';
import './service-marquee.css';

export function ServiceMarquee() {
  return (
    <section
      id="conexoes"
      className="signature-marquee"
      aria-label="Serviços da Luxe Beauty"
    >
      <p className="signature-label">Luxe Beauty · Nossos serviços</p>
      <LoopMarquee items={[...serviceCatalog]} className="signature-services" />
      <label className="marquee-control" title="Pausar movimento">
        <input
          className="marquee-pause"
          type="checkbox"
          aria-label="Pausar movimento"
        />
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3 2v8M9 2v8" stroke="currentColor" strokeWidth="2" />
        </svg>
      </label>
    </section>
  );
}
