import { MAP_EMBED_URL } from '../../data/contactData';
import { Reveal } from '../common/Reveal';

export function MapEmbed() {
  return (
    <Reveal className="bg-white rounded-[12px] p-4 shadow-yuva-md h-[480px] overflow-hidden border border-gray-light">
      <iframe
        id="gmap_canvas"
        title="G.B. Pant University of Agriculture and Technology Location Map"
        src={MAP_EMBED_URL}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full border-0 rounded-[8px]"
      />
    </Reveal>
  );
}
