import { formatPhoneDisplay } from '../../lib/format';
import type { Coordinator } from '../../types';
import { Reveal } from './Reveal';

interface CoordinatorCardProps {
  title: string;
  roleHeading: string;
  coordinators: Coordinator[];
  email: string;
}

export function CoordinatorCard({
  title,
  roleHeading,
  coordinators,
  email,
}: CoordinatorCardProps) {
  return (
    <Reveal className="mt-16 bg-white rounded-xl p-8 md:p-10 shadow-yuva-sm border border-gray-light">
      <h3 className="text-[1.75rem] mb-4">{title}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <strong className="block text-[1.1rem] mb-2 text-navy font-bold">
            {roleHeading}
          </strong>
          {coordinators.map((person) => (
            <p key={person.phone} className="m-0 text-gray-dark text-[1.05rem]">
              {person.name}:{' '}
              <a
                href={`tel:${person.phone}`}
                className="font-semibold text-saffron hover:text-saffron-hover transition-colors"
              >
                {formatPhoneDisplay(person.phone)}
              </a>
            </p>
          ))}
        </div>
        <div>
          <strong className="block text-[1.1rem] mb-2 text-navy font-bold">
            Email Address
          </strong>
          <p className="m-0 text-[1.05rem]">
            <a
              href={`mailto:${email}`}
              className="font-semibold text-saffron hover:text-saffron-hover transition-colors"
            >
              {email}
            </a>
          </p>
        </div>
      </div>
    </Reveal>
  );
}
