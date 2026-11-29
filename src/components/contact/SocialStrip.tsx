import { SITE_CONFIG } from '../../data/siteConfig';
import type { SocialPlatformId } from '../../types';
import { SocialIcon } from '../common/Icons';

const BRAND_HOVER_CLASS: Record<SocialPlatformId, string> = {
  facebook: 'hover:bg-[#1877f2]',
  instagram: 'hover:bg-[#e1306c]',
  youtube: 'hover:bg-[#ff0000]',
  linkedin: 'hover:bg-[#0077b5]',
};

export function SocialStrip() {
  return (
    <div className="bg-white rounded-[12px] p-12 shadow-yuva-sm text-center mt-16">
      <h3 className="text-[1.6rem] mb-6">Connect With Us On Social Media</h3>
      <p className="text-gray-dark mb-8 text-[1.05rem]">
        Follow our channels for live announcements, schedules, and event updates
      </p>

      <div className="flex flex-wrap justify-center gap-6">
        {SITE_CONFIG.socialLinks.map((social) => (
          <a
            key={social.id}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className={`w-[55px] h-[55px] rounded-full bg-gray-light flex items-center justify-center transition-all duration-300 shadow-yuva-sm text-navy hover:-translate-y-1 hover:shadow-yuva-md hover:text-white ${
              BRAND_HOVER_CLASS[social.id]
            }`}
          >
            <SocialIcon id={social.id} />
          </a>
        ))}
      </div>
    </div>
  );
}
