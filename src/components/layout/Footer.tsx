import { motion } from 'framer-motion';
import {
  FESTIVAL_YEAR,
  OFFICIAL_EMAILS,
  SOCIAL_LINKS,
} from '../../data/siteConfig';
import { YUVA_EASE } from '../../lib/motion';

export function Footer() {
  return (
    <footer className="bg-navy text-text-light pt-18 pb-8 mt-20 border-t-[6px] border-saffron">
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr] gap-10 lg:gap-16 mb-14">
          <div>
            <h5 className="text-white text-[1.2rem] mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[3px] after:bg-saffron after:rounded-[2px]">
              Our Contact
            </h5>
            <address className="not-italic text-[#94a3b8] leading-[1.6]">
              <p className="text-white font-bold mb-2 text-[1.05rem]">
                Vivekanand Swadhyay Mandal
              </p>
              Pantnagar, Uttarakhand
              <br />
              Pincode - 263145
              <br />
              <br />
              Email:{' '}
              <a
                href={`mailto:${OFFICIAL_EMAILS.conference}`}
                className="text-saffron hover:text-saffron-hover transition-colors"
              >
                {OFFICIAL_EMAILS.conference}
              </a>
            </address>
          </div>

          <div>
            <h5 className="text-white text-[1.2rem] mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[3px] after:bg-saffron after:rounded-[2px]">
              Follow Us
            </h5>
            <ul className="list-none space-y-3">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.id}>
                  <motion.a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.18, ease: YUVA_EASE }}
                    className="inline-block text-[#94a3b8] font-medium transition-colors duration-200 hover:text-saffron"
                  >
                    {social.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-1">
            <h5 className="text-white text-[1.2rem] mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[3px] after:bg-saffron after:rounded-[2px]">
              Quick Links
            </h5>
            <ul className="list-none space-y-3">
              <li>
                <motion.a
                  href="https://www.vsmpantnagar.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.18, ease: YUVA_EASE }}
                  className="inline-block text-[#94a3b8] font-medium transition-colors duration-200 hover:text-saffron"
                >
                  VSM Website
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="https://www.google.com/maps/place/G.B.+Pant+University+Of+Agriculture+And+Technology/@29.0228673,79.4857472,17z/data=!3m1!4b1!4m5!3m4!1s0x39091c4086dd02cb:0x39248f0543ed8f5a!8m2!3d29.0228626!4d79.4879412?hl=en-US"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.18, ease: YUVA_EASE }}
                  className="inline-block text-[#94a3b8] font-medium transition-colors duration-200 hover:text-saffron"
                >
                  Locate Us (Map)
                </motion.a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[0.9rem] text-[#64748b] text-center md:text-left">
          <p className="m-0 text-[#64748b] text-[0.9rem]">
            &copy; {FESTIVAL_YEAR} YUVA. Created By{' '}
            <strong className="text-[#e2e8f0] font-bold">Team VSM</strong>. All
            Rights Reserved.
          </p>
          <p className="m-0 text-[#64748b] text-[0.9rem]">
            Vivekanand Swadhyay Mandal, Pantnagar
          </p>
        </div>
      </div>
    </footer>
  );
}
