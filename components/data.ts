// ---------- Photo data ----------

export const PH = (id: string, w = 1200, h = 800) =>
  `https://picsum.photos/seed/${encodeURIComponent(id)}/${w}/${h}`

export interface Photo {
  id: string
  cat: string
  src: string
  title: string
  location: string
  year: number
  tags: string[]
  span: number
  ar: string
}

export interface Category {
  id: string
  name: string
  slug: string
  kind: string
}

export interface ActivityItem {
  t: string
  verb: string
  text: string
}

export const PHOTOS: Photo[] = [
  // PORTRAIT
  { id: 'p01', cat: 'portrait', src: PH('1438761681033-6461ffad8d80', 800, 1000), title: 'Sun-warm afternoon', location: 'Mexico City', year: 2024, tags: ['natural light','35mm','editorial'], span: 4, ar: '3/4' },
  { id: 'p02', cat: 'portrait', src: PH('1531746020798-e6953c6e8e04', 1200, 800), title: 'Studio №7', location: 'Brooklyn, NY', year: 2024, tags: ['studio','strobe'], span: 5, ar: '4/3' },
  { id: 'p03', cat: 'portrait', src: PH('1494790108377-be9c29b29330', 900, 1200), title: 'On the way home', location: 'Lisbon', year: 2023, tags: ['available light'], span: 3, ar: '3/4' },
  { id: 'p04', cat: 'portrait', src: PH('1488426862026-3ee34a7d66df', 900, 1200), title: 'Lila in red', location: 'Mexico City', year: 2024, tags: ['portrait','red'], span: 4, ar: '3/4' },
  { id: 'p05', cat: 'portrait', src: PH('1517841905240-472988babdf9', 1200, 800), title: 'Brothers, untitled', location: 'Marfa, TX', year: 2023, tags: ['film'], span: 8, ar: '3/2' },
  { id: 'p06', cat: 'portrait', src: PH('1500648767791-00dcc994a43e', 900, 1200), title: 'Window seat', location: 'Madrid', year: 2022, tags: ['portrait'], span: 4, ar: '3/4' },
  { id: 'p07', cat: 'portrait', src: PH('1521119989659-a83eee488004', 900, 1200), title: 'Pari (study)', location: 'Tehran', year: 2025, tags: ['short film','still'], span: 4, ar: '3/4' },
  { id: 'p08', cat: 'portrait', src: PH('1463453091185-61582044d556', 1200, 800), title: 'Backstage', location: 'Paris', year: 2024, tags: ['behind the scenes'], span: 4, ar: '3/2' },

  // EDITORIAL
  { id: 'e01', cat: 'editorial', src: PH('1483985988355-763728e1935b', 900, 1200), title: 'Roses, untitled', location: 'Los Angeles', year: 2024, tags: ['editorial','fashion'], span: 4, ar: '3/4' },
  { id: 'e02', cat: 'editorial', src: PH('1469334031218-e382a71b716b', 1200, 800), title: 'Crimson study', location: 'New York', year: 2023, tags: ['editorial'], span: 8, ar: '3/2' },
  { id: 'e03', cat: 'editorial', src: PH('1496747611176-843222e1e57c', 1200, 800), title: 'Velvet', location: 'London', year: 2024, tags: ['editorial'], span: 6, ar: '3/2' },
  { id: 'e04', cat: 'editorial', src: PH('1542295669297-4d352b042bca', 900, 1200), title: 'Yellow noon', location: 'Mexico City', year: 2023, tags: ['editorial'], span: 3, ar: '3/4' },
  { id: 'e05', cat: 'editorial', src: PH('1490481651871-ab68de25d43d', 900, 1200), title: 'Untitled, no. 4', location: 'Oaxaca', year: 2024, tags: ['editorial'], span: 3, ar: '3/4' },
  { id: 'e06', cat: 'editorial', src: PH('1485518882345-15568b007407', 1200, 800), title: 'Daylight', location: 'Athens', year: 2023, tags: ['fashion'], span: 6, ar: '3/2' },
  { id: 'e07', cat: 'editorial', src: PH('1509631179647-0177331693ae', 1200, 800), title: 'After hours', location: 'Tokyo', year: 2024, tags: ['editorial','night'], span: 6, ar: '3/2' },

  // FASHION
  { id: 'f01', cat: 'fashion', src: PH('1539109136881-3be0616acf4b', 900, 1200), title: 'Linen drape', location: 'Marrakech', year: 2024, tags: ['fashion'], span: 4, ar: '3/4' },
  { id: 'f02', cat: 'fashion', src: PH('1485518882345-15568b007407', 1200, 800), title: 'Greek light', location: 'Athens', year: 2023, tags: ['fashion'], span: 8, ar: '3/2' },
  { id: 'f03', cat: 'fashion', src: PH('1509631179647-0177331693ae', 900, 1200), title: 'Cobalt', location: 'Tokyo', year: 2024, tags: ['fashion','night'], span: 4, ar: '3/4' },
  { id: 'f04', cat: 'fashion', src: PH('1469398715555-76331a6c7c9b', 1200, 800), title: 'Knit, untitled', location: 'Reykjavik', year: 2023, tags: ['fashion','wool'], span: 4, ar: '3/2' },
  { id: 'f05', cat: 'fashion', src: PH('1502823403499-6ccfcf4fb453', 900, 1200), title: 'Plaza', location: 'Mexico City', year: 2024, tags: ['fashion'], span: 4, ar: '3/4' },

  // TRAVEL
  { id: 't01', cat: 'travel', src: PH('1506905925346-21bda4d32df4', 1200, 800), title: 'Range', location: 'Patagonia', year: 2023, tags: ['landscape','medium format'], span: 7, ar: '3/2' },
  { id: 't02', cat: 'travel', src: PH('1501785888041-af3ef285b470', 900, 1200), title: 'Pine, fog', location: 'Olympic Peninsula', year: 2022, tags: ['landscape'], span: 5, ar: '3/4' },
  { id: 't03', cat: 'travel', src: PH('1469854523086-cc02fe5d8800', 1200, 800), title: 'Coastline', location: 'Big Sur', year: 2024, tags: ['landscape'], span: 6, ar: '3/2' },
  { id: 't04', cat: 'travel', src: PH('1507525428034-b723cf961d3e', 1200, 800), title: 'Low tide', location: 'Maui', year: 2023, tags: ['landscape'], span: 6, ar: '3/2' },
  { id: 't05', cat: 'travel', src: PH('1470770841072-f978cf4d019e', 900, 1200), title: 'Highland', location: 'Iceland', year: 2024, tags: ['landscape'], span: 4, ar: '3/4' },
  { id: 't06', cat: 'travel', src: PH('1505765050516-f72dcac9c60e', 1200, 800), title: 'Salt flats', location: 'Uyuni', year: 2023, tags: ['landscape'], span: 8, ar: '3/2' },

  // VIDEO (still frames)
  { id: 'v01', cat: 'video', src: PH('1518709268805-4e9042af2176', 1600, 900), title: 'The Rose — short film', location: 'Los Angeles', year: 2025, tags: ['short film','director'], span: 12, ar: '16/9' },
  { id: 'v02', cat: 'video', src: PH('1485846234645-a62644f84728', 1200, 800), title: 'Late summer (campaign)', location: 'Mexico City', year: 2024, tags: ['commercial'], span: 4, ar: '16/10' },
  { id: 'v03', cat: 'video', src: PH('1478720568477-152d9b164e26', 1200, 800), title: 'Honey, music video', location: 'New Orleans', year: 2024, tags: ['music video'], span: 4, ar: '16/10' },
  { id: 'v04', cat: 'video', src: PH('1536440136628-849c177e76a1', 1200, 800), title: 'Field notes', location: 'Patagonia', year: 2023, tags: ['doc'], span: 4, ar: '16/10' },

  // ARCHIVE
  { id: 'a01', cat: 'archive', src: PH('1502082553048-f009c37129b9', 1200, 800), title: 'Drive home, 11pm', location: 'LA', year: 2022, tags: ['archive','35mm'], span: 6, ar: '3/2' },
  { id: 'a02', cat: 'archive', src: PH('1496950866446-3253e1470e8e', 900, 1200), title: 'Studio scrap', location: 'Brooklyn', year: 2021, tags: ['archive'], span: 3, ar: '3/4' },
  { id: 'a03', cat: 'archive', src: PH('1499781350541-7783f6c6a0c8', 900, 1200), title: 'Untitled, blue', location: 'Tokyo', year: 2022, tags: ['archive'], span: 3, ar: '3/4' },
]

export const CATEGORIES: Category[] = [
  { id: 'people', name: 'People', slug: 'people', kind: 'still' },
  { id: 'nature', name: 'Nature', slug: 'nature', kind: 'still' },
  { id: 'birds', name: 'Birds', slug: 'birds', kind: 'still' },
  { id: 'skies', name: 'Skies', slug: 'skies', kind: 'still' },
  { id: 'architecture', name: 'Architecture', slug: 'architecture', kind: 'still' },
  { id: 'foggy-nights', name: 'Foggy Nights', slug: 'foggy-nights', kind: 'still' },
  { id: 'yellows', name: 'Yellows', slug: 'yellows', kind: 'still' },
  { id: 'moments', name: 'Moments', slug: 'moments', kind: 'still' },
]

export const STUDIO = {
  name1: 'Yash',
  name2: 'Singh',
  tagline: 'Photography — Meerut, India',
  location: 'Meerut, India',
  email: 'yashs3324@gmail.com',
  instagram: 'https://www.instagram.com/yash.shot_that/',
  linkedin: 'https://www.linkedin.com/in/yash-singh-2757aa1b4/',
  twitter: 'https://x.com/yash_s33244',
  gear: 'Sony ZV-E10 Mark II · Samsung S24 FE',
}

export const ACTIVITY: ActivityItem[] = [
  { t: 'Just now', verb: 'edit', text: 'Updated caption on "Sun-warm afternoon"' },
  { t: '12 min ago', verb: 'upload', text: 'Uploaded 14 photos to Editorial' },
  { t: '1 hr ago', verb: 'create', text: 'Created new category "Archive"' },
  { t: '3 hr ago', verb: 'publish', text: 'Published "The Rose" reel to Video' },
  { t: 'Yesterday', verb: 'delete', text: 'Removed 2 photos from Fashion' },
  { t: '2 days ago', verb: 'edit', text: 'Reordered Portrait gallery' },
  { t: '3 days ago', verb: 'upload', text: 'Bulk uploaded 32 photos · Patagonia trip' },
]

export const PALETTES: Record<string, { hue: number; hueRange: number; sat: number; l1: number; l2: number }> = {
  portrait:  { hue: 22,  hueRange: 28, sat: 38, l1: 30, l2: 68 },
  editorial: { hue: 8,   hueRange: 22, sat: 48, l1: 22, l2: 54 },
  fashion:   { hue: 295, hueRange: 50, sat: 22, l1: 38, l2: 70 },
  travel:    { hue: 198, hueRange: 38, sat: 32, l1: 30, l2: 64 },
  video:     { hue: 248, hueRange: 30, sat: 28, l1: 16, l2: 40 },
  archive:   { hue: 48,  hueRange: 24, sat: 22, l1: 32, l2: 60 },
}

export function _hash(s: string): number {
  let h = 0
  for (let i = 0; i < (s || '').length; i++) h = ((h << 5) - h) + s.charCodeAt(i)
  return Math.abs(h)
}

export function gradientFor(photo: Photo): string {
  const p = PALETTES[photo.cat] || PALETTES.editorial
  const seed = _hash(photo.id)
  const h1 = (p.hue + (seed % p.hueRange)) % 360
  const h2 = (h1 + 35 + (seed % 25)) % 360
  const angle = 110 + (seed % 80)
  return `linear-gradient(${angle}deg, hsl(${h1}, ${p.sat}%, ${p.l1}%) 0%, hsl(${h2}, ${p.sat - 8}%, ${p.l2}%) 100%)`
}
