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
  bottomImage: '/images/couple_camera_behind_in_garden_horizontal.JPG',
  heroImage: '/images/couple_camera_behind_in_garden_horizontal.JPG',
  story: 'Two paths, one journey, and a day we will remember forever. With their families beside them, Shohjahon and Madina invite you to share in the beginning of their next chapter.',
  storyImages: [
    { src: '/images/couple-1.JPG', alt: 'Shohjahon and Madina in a quiet moment together' },
    { src: '/images/couple_camera_behind_no_face_vertical.JPG', alt: 'Shohjahon and Madina standing together in the garden' },
  ],
  galleryImages: [
    { src: '/images/couple_camera_behind_in_garden_horizontal.JPG', alt: 'Shohjahon and Madina walking together in the garden', aspect: 'landscape' },
    { src: '/images/couple_camera_behind_no_face_vertical.JPG', alt: 'Shohjahon and Madina standing together in the garden', aspect: 'portrait' },
    { src: '/images/couple-1.JPG', alt: 'A quiet moment shared by Shohjahon and Madina', aspect: 'portrait' },
  ] as GalleryImage[],
  venue: {
    name: "Osiyo to'yxonasi",
    address: "Osiyo to'yxonasi, Uzbekistan",
    mapsUrl: 'https://maps.app.goo.gl/nxnvRhLZR9SqiLph9',
  },
  events: [{ time: '20:00', title: 'Wedding Celebration' }] as WeddingEvent[],
  music: '/audio/song.mp3',
  finalMessage: 'Your presence will make this evening even more memorable. We look forward to celebrating together.',
  rsvp: { enabled: true, deadline: undefined as string | undefined },
}
