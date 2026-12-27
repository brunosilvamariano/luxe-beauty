import LoopMarquee from '@/components/ui/loop-marquee';
import { Pause, Play } from '@/components/ui/icons';
import { serviceCatalog } from '@/sections/home/services/services.content';
import './service-marquee.css';

export function ServiceMarquee() {
  return (
    <section
      id="conexoes"
      className="signature-marquee"
      aria-label="Serviços da Luxe Beauty"
    >
      <LoopMarquee
        items={[
          { label: serviceCatalog[0], icon: 'lashes' },
          { label: serviceCatalog[1], icon: 'brows' },
          { label: serviceCatalog[2], icon: 'wax' },
        ]}
        className="signature-services"
      />
      <label className="marquee-control" title="Pausar movimento">
        <input
          className="marquee-pause"
          type="checkbox"
          aria-label="Pausar movimento"
        />
        <Pause size={16} className="marquee-pause-icon" />
        <Play size={16} className="marquee-play-icon" />
      </label>
    </section>
  );
}
