/**
 * Showcase themes for restaurant owners.
 * Each theme maps to CSS variables applied via data-theme on <html>.
 */
export const themes = [
  {
    id: 'traditional-indian',
    name: 'Traditional Indian',
    description: 'Royal gold & deep charcoal — heritage fine dining',
    icon: 'temple_hindu',
    preview: {
      bg: '#131313',
      surface: '#201f1f',
      primary: '#f2ca50',
      accent: '#8f0f07',
      text: '#e5e2e1',
    },
    fonts: {
      display: '"Playfair Display", serif',
      body: '"Montserrat", sans-serif',
    },
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean slate & coral — contemporary urban dining',
    icon: 'apartment',
    preview: {
      bg: '#0c0f14',
      surface: '#161b22',
      primary: '#ff6b4a',
      accent: '#2dd4bf',
      text: '#e8edf5',
    },
    fonts: {
      display: '"Outfit", sans-serif',
      body: '"DM Sans", sans-serif',
    },
  },
  {
    id: 'vintage',
    name: 'Vintage',
    description: 'Warm cream & sepia — classic old-world charm',
    icon: 'history_edu',
    preview: {
      bg: '#1a1410',
      surface: '#2a211c',
      primary: '#c4a35a',
      accent: '#8b5e3c',
      text: '#f3e9d8',
    },
    fonts: {
      display: '"Cormorant Garamond", serif',
      body: '"Lora", serif',
    },
  },
  {
    id: 'coastal',
    name: 'Coastal',
    description: 'Navy & seafoam — breezy waterfront elegance',
    icon: 'sailing',
    preview: {
      bg: '#0a1628',
      surface: '#122038',
      primary: '#5ec8e8',
      accent: '#e8b86d',
      text: '#e6f0f8',
    },
    fonts: {
      display: '"Fraunces", serif',
      body: '"Nunito Sans", sans-serif',
    },
  },
  {
    id: 'elegant-light',
    name: 'Elegant Light',
    description: 'Soft ivory & charcoal — bright refined luxury',
    icon: 'light_mode',
    preview: {
      bg: '#f7f4ef',
      surface: '#ffffff',
      primary: '#9a3412',
      accent: '#1c1917',
      text: '#1c1917',
    },
    fonts: {
      display: '"Playfair Display", serif',
      body: '"Montserrat", sans-serif',
    },
  },
  {
    id: 'neon',
    name: 'Neon',
    description: 'Electric magenta & cyan — nightlife glow',
    icon: 'bolt',
    preview: {
      bg: '#05050a',
      surface: '#12121c',
      primary: '#ff2bd6',
      accent: '#00f0ff',
      text: '#f0e8ff',
    },
    fonts: {
      display: '"Space Grotesk", sans-serif',
      body: '"Outfit", sans-serif',
    },
  },
]

export const defaultThemeId = 'traditional-indian'

export const getThemeById = (id) => themes.find((t) => t.id === id) ?? themes[0]
