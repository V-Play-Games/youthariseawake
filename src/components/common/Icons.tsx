import {
  Briefcase,
  Camera,
  CirclePlay,
  Clock,
  FileText,
  Film,
  Share2,
  Star,
  Trophy,
  Zap,
} from 'lucide-react';
import type { CompetitionIconName, SocialPlatformId } from '../../types';

export function CompetitionSectionIcon({ name }: { name: CompetitionIconName }) {
  const iconClass = 'w-[18px] h-[18px] text-saffron shrink-0';

  switch (name) {
    case 'star':
      return <Star className={iconClass} strokeWidth={2.5} aria-hidden="true" />;
    case 'clock':
      return <Clock className={iconClass} strokeWidth={2.5} aria-hidden="true" />;
    case 'bolt':
      return <Zap className={iconClass} strokeWidth={2.5} aria-hidden="true" />;
    case 'trophy':
      return <Trophy className={iconClass} strokeWidth={2.5} aria-hidden="true" />;
    case 'document':
      return <FileText className={iconClass} strokeWidth={2.5} aria-hidden="true" />;
    case 'film':
      return <Film className={iconClass} strokeWidth={2.5} aria-hidden="true" />;
  }
}

export function SocialIcon({
  id,
  className = 'w-6 h-6',
}: {
  id: SocialPlatformId;
  className?: string;
}) {
  switch (id) {
    case 'facebook':
      return <Share2 className={className} aria-hidden="true" />;
    case 'instagram':
      return <Camera className={className} aria-hidden="true" />;
    case 'youtube':
      return <CirclePlay className={className} aria-hidden="true" />;
    case 'linkedin':
      return <Briefcase className={className} aria-hidden="true" />;
  }
}
