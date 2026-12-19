import singer from '@/assets/artist-hero.webp'
import guitarist from '@/assets/artist-guitarist.webp'
import producer from '@/assets/artist-producer.webp'

export const heroSlides = [
  {
    image: singer,
    word: 'REWARDS.',
    name: 'Singer',
    alt: 'Original editorial portrait of a fictional singer holding a microphone',
    copy: 'Your royalties belong to you.',
  },
  {
    image: guitarist,
    word: 'FUTURE.',
    name: 'Guitarist',
    alt: 'Original editorial portrait of a fictional guitarist in a leather jacket',
    copy: 'Build what comes next. On your terms.',
  },
  {
    image: producer,
    word: 'SUCCESS.',
    name: 'Producer',
    alt: 'Original editorial portrait of a fictional producer wearing studio headphones',
    copy: 'Keep the rights. Grow your career.',
  },
] as const
export const SLIDE_DURATION = 6500
