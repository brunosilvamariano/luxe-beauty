import { serviceCatalog } from '@/sections/home/services/services.content';
import { site } from '@/config/site';
import { contact } from '@/config/contact';
import socialImage from '@/assets/images/shared/luxe-beauty/social-share-whatsapp.jpg';
import logo from '@/assets/images/shared/luxe-beauty/luxe-beauty-symbol.svg';
import { googleReviews } from '@/content/google-reviews';
import { serviceAreas } from '@/content/service-areas';

export function BusinessSchema() {
  const imageUrl = new URL(socialImage.src, site.url).href;
  const business = {
    '@type': 'BeautySalon',
    '@id': `${site.url}/#luxe-beauty`,
    name: site.name,
    description: site.description,
    url: site.url,
    image: imageUrl,
    mainEntityOfPage: { '@id': `${site.url}/#webpage` },
    logo: new URL(logo.src, site.url).href,
    telephone: `+${contact.whatsappNumber}`,
    hasMap: contact.mapsUrl,
    sameAs: [contact.instagram, googleReviews.profile],
    areaServed: serviceAreas.map((area) => ({
      '@type': area.type,
      name: area.name,
      containedInPlace:
        area.type === 'Place'
          ? { '@type': 'City', name: contact.address.city }
          : { '@type': 'State', name: 'Santa Catarina' },
    })),
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${contact.address.street}, ${contact.address.neighborhood}`,
      addressLocality: contact.address.city,
      addressRegion: contact.address.state,
      postalCode: contact.address.postalCode,
      addressCountry: 'BR',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços Luxe Beauty',
      itemListElement: serviceCatalog.map((name) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name,
          provider: { '@id': `${site.url}/#luxe-beauty` },
          areaServed: { '@type': 'City', name: contact.address.city },
        },
      })),
    },
  };
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      business,
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: site.name,
        alternateName: 'Luxe Beauty',
        inLanguage: 'pt-BR',
        publisher: { '@id': `${site.url}/#luxe-beauty` },
      },
      {
        '@type': 'WebPage',
        '@id': `${site.url}/#webpage`,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: 'pt-BR',
        mainEntity: { '@id': `${site.url}/#luxe-beauty` },
        isPartOf: { '@id': `${site.url}/#website` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: imageUrl,
          width: socialImage.width,
          height: socialImage.height,
          caption: 'Luxe Beauty — Cílios, sobrancelhas e epilação com Janice',
        },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD contains only trusted configuration and escapes HTML delimiters.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\u003c'),
      }}
    />
  );
}
