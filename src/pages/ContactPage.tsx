import { Mail, MapPin, Phone } from 'lucide-react';
import {
  CONTACT_EMAILS,
  CONTACT_HERO,
  CONTACT_META,
  CONTACT_PHONES,
  CONTACT_VENUE,
} from '../data/contactData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageHero } from '../components/common/PageHero';
import { ContactInfoCard } from '../components/contact/ContactInfoCard';
import { MapEmbed } from '../components/contact/MapEmbed';
import { SocialStrip } from '../components/contact/SocialStrip';

export function ContactPage() {
  useDocumentTitle(CONTACT_META.title, CONTACT_META.description);

  return (
    <>
      <PageHero title={CONTACT_HERO.title} subtitle={CONTACT_HERO.subtitle} />

      <section className="py-20">
        <div className="w-full max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-10 md:gap-12">
            <div className="flex flex-col gap-6">
              <ContactInfoCard
                icon={<MapPin className="w-6 h-6" aria-hidden="true" />}
                title={CONTACT_VENUE.title}
              >
                {CONTACT_VENUE.lines.map((line) => (
                  <p key={line} className="m-0 text-[0.95rem] text-gray-dark">
                    {line}
                  </p>
                ))}
              </ContactInfoCard>

              <ContactInfoCard
                icon={<Phone className="w-6 h-6" aria-hidden="true" />}
                title={CONTACT_PHONES.title}
              >
                {CONTACT_PHONES.groups.map((group, idx) => (
                  <p
                    key={group.heading}
                    className={`text-[0.95rem] text-gray-dark ${
                      idx === 0 ? 'mb-2' : 'm-0'
                    }`}
                  >
                    <strong className="font-bold text-navy">
                      {group.heading}
                    </strong>
                    <br />
                    {group.people.map((person, pIdx) => (
                      <span key={person.phone}>
                        {person.name}:{' '}
                        <a
                          href={`tel:${person.phone}`}
                          className="font-semibold text-gray-dark hover:text-saffron transition-colors"
                        >
                          {person.display}
                        </a>
                        {pIdx < group.people.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                ))}
              </ContactInfoCard>

              <ContactInfoCard
                icon={<Mail className="w-6 h-6" aria-hidden="true" />}
                title={CONTACT_EMAILS.title}
              >
                {CONTACT_EMAILS.items.map((item) => (
                  <p
                    key={item.email}
                    className="m-0 text-[0.95rem] text-gray-dark"
                  >
                    {item.label}{' '}
                    <a
                      href={`mailto:${item.email}`}
                      className="text-gray-dark hover:text-saffron transition-colors"
                    >
                      {item.email}
                    </a>
                  </p>
                ))}
              </ContactInfoCard>
            </div>

            <MapEmbed />
          </div>

          <SocialStrip />
        </div>
      </section>
    </>
  );
}
