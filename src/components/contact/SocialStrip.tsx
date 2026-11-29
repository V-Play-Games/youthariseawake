import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../../data/siteConfig';
import { YUVA_EASE } from '../../lib/motion';
import type { SocialPlatformId } from '../../types';
import { SocialIcon } from '../common/Icons';
import { Reveal } from '../common/Reveal';

const BRAND_HOVER_CLASS: Record<SocialPlatformId, string> = {
  facebook: 'hover:bg-[#1877f2]',
  instagram: 'hover:bg-[#e1306c]',
  youtube: 'hover:bg-[#ff0000]',
  linkedin: 'hover:bg-[#0077b5]',
};

export function SocialStrip() {
  return (
    <Reveal className="bg-white rounded-[12px] p-12 shadow-yuva-sm text-center mt-16">
      <h3 className="text-[1.6rem] mb-6">Connect With Us On Social Media</h3>
      <p className="text-gray-dark mb-8 text-[1.05rem]">
        Follow our channels for live announcements, schedules, and event updates
      </p>

      <div className="flex flex-wrap justify-center gap-6">
        {SITE_CONFIG.socialLinks.map((social) => (
          <motion.a
            key={social.id}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            title={social.label}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.2, ease: YUVA_EASE }}
            className={`w-[55px] h-[55px] rounded-full bg-gray-light flex items-center justify-center transition-colors duration-200 shadow-yuva-sm hover:shadow-yuva-md text-navy hover:text-white ${
              BRAND_HOVER_CLASS[social.id]
            }`}
          >
            <SocialIcon id={social.id} />
          </motion.a>
        ))}
      </div>
    </Reveal>
  );
}
