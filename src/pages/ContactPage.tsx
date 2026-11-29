import { Mail, MapPin, Phone } from 'lucide-react';
import { CONFERENCE_CONTACT } from '../data/conferenceData';
import { DEBATE_CONTACT } from '../data/debateData';
import { FESTIVAL_YEAR, OFFICIAL_EMAILS, VENUE } from '../data/siteConfig';
import { formatPhoneDisplay } from '../lib/format';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageHero } from '../components/common/PageHero';
import { ContactInfoCard } from '../components/contact/ContactInfoCard';
import { MapEmbed } from '../components/contact/MapEmbed';
import { SocialStrip } from '../components/contact/SocialStrip';

export function ContactPage() {
  useDocumentTitle(
    `Contact Us | YUVA ${FESTIVAL_YEAR}`,
    `Get in touch with Vivekanand Swadhyay Mandal for YUVA ${FESTIVAL_YEAR} queries, registrations, venues, or coordination.`,
  );

  return (
    <>
      <PageHero title="Contact Us" subtitle="Get in Touch with Team VSM" />

      <section className="py-20">
        <div className="w-full max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-10 md:gap-12">
            <div className="flex flex-col gap-6">
              <ContactInfoCard
                icon={<MapPin className="w-6 h-6" aria-hidden="true" />}
                title="Event Venue Address"
              >
                <p className="m-0 text-[0.95rem] text-gray-dark">{VENUE.full}</p>
                <p className="m-0 text-[0.95rem] text-gray-dark">
                  Udham Singh Nagar (263145) – Uttarakhand, India
                </p>
              </ContactInfoCard>

              <ContactInfoCard
                icon={<Phone className="w-6 h-6" aria-hidden="true" />}
                title="Phone Contacts"
              >
                <p className="text-[0.95rem] text-gray-dark mb-2">
                  <strong className="font-bold text-navy">
                    National Youth Conference (Manthan):
                  </strong>
                  <br />
                  {CONFERENCE_CONTACT.map((person, idx) => (
                    <span key={person.phone}>
                      {person.name}:{' '}
                      <a
                        href={`tel:${person.phone}`}
                        className="font-semibold text-gray-dark hover:text-saffron transition-colors"
                      >
                        {formatPhoneDisplay(person.phone)}
                      </a>
                      {idx < CONFERENCE_CONTACT.length - 1 && <br />}
                    </span>
                  ))}
                </p>

                <p className="text-[0.95rem] text-gray-dark m-0">
                  <strong className="font-bold text-navy">
                    National Debate Competition (Udbhav):
                  </strong>
                  <br />
                  {DEBATE_CONTACT.map((person, idx) => (
                    <span key={person.phone}>
                      {person.name}:{' '}
                      <a
                        href={`tel:${person.phone}`}
                        className="font-semibold text-gray-dark hover:text-saffron transition-colors"
                      >
                        {formatPhoneDisplay(person.phone)}
                      </a>
                      {idx < DEBATE_CONTACT.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </ContactInfoCard>

              <ContactInfoCard
                icon={<Mail className="w-6 h-6" aria-hidden="true" />}
                title="Official Email Addresses"
              >
                <p className="m-0 text-[0.95rem] text-gray-dark">
                  For Conference:{' '}
                  <a
                    href={`mailto:${OFFICIAL_EMAILS.conference}`}
                    className="text-gray-dark hover:text-saffron transition-colors"
                  >
                    {OFFICIAL_EMAILS.conference}
                  </a>
                </p>
                <p className="m-0 text-[0.95rem] text-gray-dark">
                  For Debate:{' '}
                  <a
                    href={`mailto:${OFFICIAL_EMAILS.debate}`}
                    className="text-gray-dark hover:text-saffron transition-colors"
                  >
                    {OFFICIAL_EMAILS.debate}
                  </a>
                </p>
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
