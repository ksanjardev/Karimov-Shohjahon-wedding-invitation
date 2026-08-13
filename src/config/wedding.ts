export interface WeddingEvent { time: string; title: string; description?: string }
export interface GalleryImage { src: string; alt: string; aspect: 'portrait' | 'landscape' | 'square' }

export const wedding = {
  groomName: 'Shohjahon',
  brideName: 'Madina',
  groomFullName: 'Shohjahon Karimov',
  brideFullName: 'Madina Eshpulatova',
  date: '2026-08-29',
  time: '20:00',
  formattedDate: '29 August 2026',
  dayOfWeek: 'Saturday',
  dayNumber: '29',
  month: 'August',
  year: '2026',
  heroImage: '/images/hero.JPG',
  story: 'Two paths, one journey, and a day we will remember forever. With their families beside them, Shohjahon and Madina invite you to share in the beginning of their next chapter.',
  storyImages: [
    { src: '/images/couple-1.JPG', alt: 'Shohjahon and Madina in a quiet moment together' },
    { src: '/images/hero.JPG', alt: 'Shohjahon and Madina photographed outdoors' },
  ],
  galleryImages: [
    { src: '/images/hero.JPG', alt: 'A cinematic portrait of Shohjahon and Madina', aspect: 'landscape' },
    { src: '/images/couple-1.JPG', alt: 'A quiet moment shared by Shohjahon and Madina', aspect: 'portrait' },
  ] as GalleryImage[],
  venue: {
    name: "Osiyo to'yxonasi",
    address: "Osiyo to'yxonasi, Uzbekistan",
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Osiyo%20to%27yxonasi',
  },
  events: [{ time: '20:00', title: 'Wedding Celebration' }] as WeddingEvent[],
  music: undefined as string | undefined,
  finalMessage: 'Your presence will make this evening even more memorable. We look forward to celebrating together.',
  rsvp: { enabled: true, deadline: undefined as string | undefined },
}
