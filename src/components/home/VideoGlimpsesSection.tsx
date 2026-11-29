import { VIDEO_GLIMPSES_DATA } from '../../data/homeData';
import { Reveal } from '../common/Reveal';

export function VideoGlimpsesSection() {
  return (
    <section className="py-20 bg-gray-light" id="register">
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-12">
          <Reveal className="bg-white rounded-[12px] p-9 shadow-yuva-md">
            <h3 className="text-[1.6rem] mb-6 border-b-2 border-gray-light pb-3">
              Glimpses of YUVA
            </h3>
            <div className="flex flex-col gap-6">
              {VIDEO_GLIMPSES_DATA.map((video) => (
                <div
                  key={video.src}
                  className="relative pb-[56.25%] h-0 overflow-hidden rounded-[12px] shadow-yuva-sm border border-gray-light"
                >
                  <iframe
                    src={video.src}
                    title={video.title}
                    allowFullScreen
                    className="absolute top-0 left-0 w-full h-full border-0"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
