import { ArrowUpRight, MapPin } from '@/components/ui/icons';
import { contact } from '@/config/contact';
import { localAttendance } from '@/content/service-areas';
import './studio-location.css';

export function StudioLocation() {
  return (
    <section
      id="localizacao"
      className="studio-location"
      aria-labelledby="location-title"
    >
      <div className="wrap studio-location-grid">
        <div className="studio-location-heading">
          <p className="studio-location-label">
            <MapPin size={19} /> Boehmerwald · Joinville
          </p>
          <h2 id="location-title">
            Seu cuidado,
            <br />
            <em>perto de você.</em>
          </h2>
        </div>
        <div className="studio-location-details">
          <p>{localAttendance.description}</p>
          <a
            className="studio-location-address"
            href={contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver o endereço da Luxe Beauty no Google Maps (abre em nova aba)"
          >
            <span>
              <strong>{contact.address.street}</strong>
              <span>
                {contact.address.neighborhood}, {contact.address.city} ·{' '}
                {contact.address.state}
              </span>
            </span>
            <span className="studio-location-arrow">
              <ArrowUpRight size={21} />
            </span>
          </a>
          <span className="studio-location-note">
            Atendimento com horário marcado.
          </span>
        </div>
      </div>
    </section>
  );
}
