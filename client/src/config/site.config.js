/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  SITE CONFIG — single source of truth for all website content
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * Edit this file to change:
 *  • Brand name, tagline, contact details
 *  • Images (hero, menu, gallery, outlets…)
 *  • Home / Menu / Outlets / Contact copy
 *  • Menu items, categories, prices
 *  • Navigation & footer links
 *
 * Themes (look & feel) stay in src/data/themes.js and the FAB customizer.
 * ═══════════════════════════════════════════════════════════════════════════
 */

/** Helper: HD Unsplash URL */
const img = (photoId, w = 1600) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&q=85`

const siteConfig = {
  /* ─── Brand ───────────────────────────────────────────────────────────── */
  brand: {
    name: 'Royal Table',
    tagline: 'Fine Dining Experience',
    /** Used in document title: "{name} — {titleSuffix}" */
    titleSuffix: 'Restaurant Showcase',
    email: 'hello@royaltable.demo',
    phone: '+91 98765 43210',
    phoneTel: '+919876543210',
    hours: 'Everyday: 11:30 AM - 11:00 PM',
    /** Short blurb under brand in footer */
    footerBlurb:
      'Premium restaurant website showcase for owners who want an impressive online presence.',
    copyrightNote: 'Showcase demo — not a live restaurant.',
  },

  /* ─── Navigation ──────────────────────────────────────────────────────── */
  navigation: {
    items: [
      { label: 'Home', to: '/', end: true },
      { label: 'Menu', to: '/menu' },
      { label: 'Outlets', to: '/outlets' },
      { label: 'Contact', to: '/contact' },
    ],
    footerLinks: [
      { label: 'Home', to: '/' },
      { label: 'Menu', to: '/menu' },
      { label: 'Outlets', to: '/outlets' },
      { label: 'Contact', to: '/contact' },
    ],
  },

  /* ─── Images (swap URLs or paths here) ────────────────────────────────── */
  images: {
    hero: img('photo-1585937421612-70a008356fbe'),
    /* Traditional Indian spices — heritage story visual */
    story: img('photo-1596040033229-a9821ebd058d'),
    contact: img('photo-1559339352-11d035aa65de'),
    outletsHero: img('photo-1414235077428-338989a2e8c0'),

    /* Menu — HQ food photography */
    muttonBiryani: img('photo-1631515243349-e0cb75fb8d3a'),
    chickenBiryani: img('photo-1563379091339-03b21ab4a4f8'),
    eggBiryani: img('photo-1589302168068-964664d93dc0'),
    koshaMangsho: img('photo-1603894584373-5ac82b2ae398'),
    chingriMalai: img('photo-1559737558-2f5a35f4523b'),
    fishCurry: img('photo-1467003909585-2f8a72700288'),
    shorsheIlish: img('photo-1519708227418-c8fd9a32b7a2'),
    alooPosto: img('photo-1455619452474-d2be8b1e70cd'),
    luchi: img('photo-1601050690597-df0568f70950'),
    beguni: img('photo-1606491956689-2ea866880067'),
    fishFry: img('photo-1534422298391-e4f8c172dddb'),
    chaap: img('photo-1574484284002-952d92456975'),
    kebab: img('photo-1599487488170-d11ec9c172f0'),
    dal: img('photo-1546833999-b9f581a1996d'),
    thali: img('photo-1585937421612-70a008356fbe'),
    feast: img('photo-1517248135467-4c7edcad34c4'),
    mishtiDoi: img('photo-1488477181946-6428a0291777'),
    rosogolla: img('photo-1551024506-0bccd828d307'),
    payesh: img('photo-1563805042-7684c019e1cb'),
    dessert: img('photo-1488477181946-6428a0291777'),

    outlet1: img('photo-1517248135467-4c7edcad34c4'),
    outlet2: img('photo-1552566626-52f8b828add9'),
    outlet3: img('photo-1559339352-11d035aa65de'),

    /* Gallery */
    gallery1: img('photo-1631515243349-e0cb75fb8d3a'),
    gallery2: img('photo-1585937421612-70a008356fbe'),
    gallery3: img('photo-1596040033229-a9821ebd058d'),
    gallery4: img('photo-1563379091339-03b21ab4a4f8'),
    gallery5: img('photo-1599487488170-d11ec9c172f0'),
    gallery6: img('photo-1603894584373-5ac82b2ae398'),
    gallery7: img('photo-1414235077428-338989a2e8c0'),
    gallery8: img('photo-1517248135467-4c7edcad34c4'),
    gallery9: img('photo-1559339352-11d035aa65de'),
    gallery10: img('photo-1488477181946-6428a0291777'),
    gallery11: img('photo-1467003909585-2f8a72700288'),
    gallery12: img('photo-1601050690597-df0568f70950'),
  },

  /* ─── Home page ───────────────────────────────────────────────────────── */
  home: {
    hero: {
      imageKey: 'hero',
      imageAlt: 'Premium restaurant dining presentation',
      badges: [
        { icon: 'star', label: '4.9/5 from 10k+ reviews' },
        { icon: 'restaurant', label: 'Dine-in Experience' },
      ],
      /** Subtitle under brand name + tagline */
      description:
        'A premium website experience designed to impress. Switch themes live, explore HD photography, and see how your restaurant can look online.',
      primaryCta: { label: 'Explore Menu', to: '/menu' },
      secondaryCta: { label: 'Our Story', to: '/#story' },
    },
    story: {
      imageKey: 'story',
      imageAlt: 'Vibrant traditional Indian spices and masalas',
      eyebrow: 'Our Heritage',
      title: 'Crafted for owners who want a royal first impression',
      body: 'This showcase demonstrates a complete restaurant digital presence — storytelling, signature menus, multi-location discovery, and contact — wrapped in a design system that can shift from traditional Indian grandeur to modern, vintage, or coastal moods with one tap.',
      linkLabel: 'View the menu',
      linkTo: '/menu',
      stat: { value: '25+', label: 'Years' },
    },
    menuPreview: {
      title: 'Signature Menu',
      subtitle: 'Curated dishes with HD photography — ready to swap for your real menu.',
      viewAllLabel: 'Explore Full Menu',
      viewAllTo: '/menu',
    },
    promises: {
      title: 'The Promise',
      items: [
        {
          icon: 'local_florist',
          title: 'Fresh Ingredients',
          description: 'Sourced daily to ensure maximum aroma and flavour in every plate.',
        },
        {
          icon: 'verified',
          title: 'Signature Recipes',
          description: 'Time-honoured techniques refined for a memorable dining experience.',
        },
        {
          icon: 'cleaning_services',
          title: 'Strict Hygiene',
          description: 'State-of-the-art kitchens maintaining the highest standards of cleanliness.',
        },
        {
          icon: 'restaurant',
          title: 'Refined Ambience',
          description: 'Experience true hospitality in a setting designed for the perfect meal.',
        },
      ],
    },
    outlets: {
      title: 'Find Us',
      subtitle: 'Multi-location layout ready for your real outlets.',
      viewAllLabel: 'View All Locations',
      viewAllTo: '/outlets',
    },
    gallery: {
      title: 'Gallery',
      subtitle: 'Tap any photo for a full-screen view.',
      items: [
        { id: 'gallery-1', imageKey: 'gallery1', alt: 'Kolkata-style mutton biryani in a copper handi' },
        { id: 'gallery-2', imageKey: 'gallery2', alt: 'Traditional Bengali thali with rice and curries' },
        { id: 'gallery-3', imageKey: 'gallery3', alt: 'Colourful Indian spices and masalas' },
        { id: 'gallery-4', imageKey: 'gallery4', alt: 'Fragrant chicken biryani overhead' },
        { id: 'gallery-5', imageKey: 'gallery5', alt: 'Grilled kebabs fresh from the tandoor' },
        { id: 'gallery-6', imageKey: 'gallery6', alt: 'Slow-cooked kosha mangsho curry' },
        { id: 'gallery-7', imageKey: 'gallery7', alt: 'Fine dining restaurant ambience' },
        { id: 'gallery-8', imageKey: 'gallery8', alt: 'Guests enjoying a royal feast' },
        { id: 'gallery-9', imageKey: 'gallery9', alt: 'Warm evening restaurant interior' },
        { id: 'gallery-10', imageKey: 'gallery10', alt: 'Mishti and traditional Bengali desserts' },
        { id: 'gallery-11', imageKey: 'gallery11', alt: 'Fresh fish curry plated elegantly' },
        { id: 'gallery-12', imageKey: 'gallery12', alt: 'Crispy evening snacks and fritters' },
      ],
    },
    testimonials: {
      title: 'Guest Voices',
      items: [
        {
          quote:
            'An unforgettable dining experience. The flavours are balanced, the service is warm, and the atmosphere is pure luxury.',
          author: 'Rajesh M.',
        },
        {
          quote:
            'A nostalgic journey with every bite. This place has preserved authentic flavour while elevating the whole experience.',
          author: 'Sneha B.',
        },
        {
          quote:
            'Perfect for showcasing what a restaurant website can feel like — rich photography, elegant typography, seamless flow.',
          author: 'Amit K.',
        },
      ],
    },
    faqs: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'Is this a live restaurant website?',
          answer:
            'This is a high-quality showcase demo for restaurant owners. Use the palette button to preview themes, brand name, and motion options.',
        },
        {
          question: 'Can I customize the look?',
          answer:
            'Yes. Open the floating customizer to switch between Traditional Indian, Modern, Vintage, Coastal, and Elegant Light themes instantly.',
        },
        {
          question: 'Do you build sites like this for restaurants?',
          answer:
            'This template demonstrates what owners can expect: HD imagery, subtle animations, multi-theme branding, menu, outlets, and contact flows.',
        },
      ],
    },
    contactCta: {
      title: 'Ready to impress your guests?',
      description:
        'Open the floating palette button to try themes live. This contact block shows how inquiries and reservations can look on your finished site.',
      form: {
        namePlaceholder: 'Your Name',
        emailPlaceholder: 'Your Email',
        messagePlaceholder: 'Your Message',
        submitLabel: 'Send Message',
      },
    },
  },

  /* ─── Menu page ───────────────────────────────────────────────────────── */
  menu: {
    hero: {
      eyebrow: 'Culinary Collection',
      title: 'A Symphony of Flavour & Craft',
      subtitle:
        'Traditional Bengali favourites with HD photography — filter by category and swap in your real dishes anytime.',
    },
    /** Filter chips — item.category must match category.id (except "all") */
    categories: [
      { id: 'all', label: 'All' },
      { id: 'biryani', label: 'Biryani' },
      { id: 'mains', label: 'Mains & Curries' },
      { id: 'starters', label: 'Starters & Kababs' },
      { id: 'sides', label: 'Sides' },
      { id: 'desserts', label: 'Mithai & Desserts' },
      { id: 'combos', label: 'Royal Combos' },
    ],
    emptyFilterMessage: 'No dishes in this category yet.',
    fullMenuTitle: 'Full Menu',
    /** Home preview shows this many when "All" is selected */
    homePreviewLimit: 6,
    /** Full catalogue — filterable on Home & Menu */
    items: [
      {
        id: 'kolkata-mutton-biryani',
        name: 'Kolkata Mutton Biryani',
        category: 'biryani',
        badge: "Chef's Special",
        description:
          'Slow-cooked mutton, fragrant basmati, and the iconic golden potato — the soul of Kolkata on a plate.',
        price: 'Rs 450',
        meta: 'Serves 1',
        imageKey: 'muttonBiryani',
      },
      {
        id: 'chicken-biryani',
        name: 'Chicken Biryani',
        category: 'biryani',
        description:
          'Tender chicken marinated in yogurt and saffron, layered with rice and sealed for dum cooking.',
        price: 'Rs 320',
        meta: 'Serves 1',
        imageKey: 'chickenBiryani',
      },
      {
        id: 'egg-biryani',
        name: 'Egg Biryani',
        category: 'biryani',
        description:
          'Soft boiled eggs nestled in spiced basmati — light, aromatic, and deeply satisfying.',
        price: 'Rs 220',
        meta: 'Serves 1',
        imageKey: 'eggBiryani',
      },
      {
        id: 'kosha-mangsho',
        name: 'Kosha Mangsho',
        category: 'mains',
        badge: 'Bengali Classic',
        description:
          'Slow-braised mutton in a thick, caramelised onion-ginger gravy — pure Sunday comfort.',
        price: 'Rs 380',
        meta: 'Serves 1',
        imageKey: 'koshaMangsho',
      },
      {
        id: 'chingri-malai-curry',
        name: 'Chingri Malai Curry',
        category: 'mains',
        badge: 'Signature',
        description:
          'Prawns simmered in silky coconut milk with mild spices — a Bengali celebration dish.',
        price: 'Rs 420',
        meta: 'Serves 1',
        imageKey: 'chingriMalai',
      },
      {
        id: 'shorshe-ilish',
        name: 'Shorshe Ilish',
        category: 'mains',
        description:
          'Hilsa steamed in pungent mustard sauce — the crown jewel of Bengali cuisine.',
        price: 'Rs 480',
        meta: 'Seasonal',
        imageKey: 'shorsheIlish',
      },
      {
        id: 'rui-macher-jhol',
        name: 'Rui Macher Jhol',
        category: 'mains',
        description:
          'Light, turmeric-kissed carp curry with potatoes — everyday Bengali home cooking elevated.',
        price: 'Rs 280',
        meta: 'Serves 1',
        imageKey: 'fishCurry',
      },
      {
        id: 'aloo-posto',
        name: 'Aloo Posto',
        category: 'mains',
        description:
          'Potatoes cooked in ground poppy-seed paste — mild, nutty, and unmistakably Bangali.',
        price: 'Rs 180',
        meta: 'Vegetarian',
        imageKey: 'alooPosto',
      },
      {
        id: 'mutton-chaap',
        name: 'Mutton Chaap',
        category: 'starters',
        description:
          'Succulent mutton chops marinated and slow-roasted in a rich poppy-cashew masala.',
        price: 'Rs 320',
        meta: 'Starter',
        imageKey: 'chaap',
      },
      {
        id: 'chicken-chaap',
        name: 'Chicken Chaap',
        category: 'starters',
        description:
          'Whole chicken leg bathed in velvety poppy seed gravy — a feast with biryani or paratha.',
        price: 'Rs 260',
        meta: 'Starter',
        imageKey: 'chaap',
      },
      {
        id: 'reshmi-kebab',
        name: 'Reshmi Kebab',
        category: 'starters',
        description:
          'Silky minced chicken skewers, cream-marinated and charcoal-grilled to perfection.',
        price: 'Rs 220',
        meta: 'Starter',
        imageKey: 'kebab',
      },
      {
        id: 'fish-fry',
        name: 'Bhetki Fish Fry',
        category: 'starters',
        badge: 'Popular',
        description:
          'Crispy crumbed bhetki fillet with kasundi on the side — a Calcutta club classic.',
        price: 'Rs 240',
        meta: 'Starter',
        imageKey: 'fishFry',
      },
      {
        id: 'beguni',
        name: 'Beguni',
        category: 'starters',
        description:
          'Crisp eggplant fritters in light besan batter — monsoon evenings in every bite.',
        price: 'Rs 90',
        meta: 'Snack',
        imageKey: 'beguni',
      },
      {
        id: 'luchi-alur-dom',
        name: 'Luchi Alur Dom',
        category: 'sides',
        description:
          'Puffy pure-ghee luchis with spicy potato curry — breakfast of champions, anytime.',
        price: 'Rs 140',
        meta: 'Side',
        imageKey: 'luchi',
      },
      {
        id: 'bhaja-dal',
        name: 'Tarka Dal',
        category: 'sides',
        description:
          'Yellow lentils tempered with ghee, cumin, and dried red chilli — simple and soulful.',
        price: 'Rs 120',
        meta: 'Side',
        imageKey: 'dal',
      },
      {
        id: 'mishti-doi',
        name: 'Mishti Doi',
        category: 'desserts',
        badge: 'Must Try',
        description:
          'Caramel-sweet set yogurt served chilled in earthen pots — pure nostalgia.',
        price: 'Rs 80',
        meta: 'Dessert',
        imageKey: 'mishtiDoi',
      },
      {
        id: 'rosogolla',
        name: 'Rosogolla',
        category: 'desserts',
        description:
          'Soft spongy chhana balls in light sugar syrup — Bengal’s gift to the world.',
        price: 'Rs 60',
        meta: 'Dessert',
        imageKey: 'rosogolla',
      },
      {
        id: 'payesh',
        name: 'Kheer Payesh',
        category: 'desserts',
        description:
          'Slow-simmered rice pudding with cardamom, bay leaf, and reduced milk.',
        price: 'Rs 90',
        meta: 'Dessert',
        imageKey: 'payesh',
      },
      {
        id: 'royal-feast',
        name: 'Royal Bengali Feast',
        category: 'combos',
        badge: 'Feast for 2',
        description:
          'Biryani, chaap, raita, and mishti — a complete royal spread for two to share.',
        price: 'From Rs 899',
        meta: 'Combo',
        imageKey: 'feast',
      },
      {
        id: 'family-thali',
        name: 'Bangali Family Thali',
        category: 'combos',
        description:
          'Rice, dal, seasonal veg, fish or mutton curry, fry, and mishti — a full home-style meal.',
        price: 'Rs 350',
        meta: 'Thali',
        imageKey: 'thali',
      },
    ],
    featured: {
      id: 'kolkata-mutton-biryani',
      name: 'Kolkata Mutton Biryani',
      badge: 'Best Seller',
      description:
        'Our magnum opus. Tender mutton, long-grain basmati, and the signature potato — slow-cooked dum pukht style in a sealed copper handi.',
      price: 'Rs 450',
      originalPrice: 'Rs 520',
      imageKey: 'muttonBiryani',
    },
    classics: {
      title: 'The Classics',
      items: [
        {
          id: 'classic-chicken-biryani',
          name: 'Chicken Biryani',
          description: 'Fragrant rice, succulent chicken, and the iconic golden potato.',
          price: 'Rs 320',
          span: 'wide-left',
          imageKey: 'chickenBiryani',
        },
        {
          id: 'classic-mutton-chaap',
          name: 'Mutton Chaap',
          price: 'Rs 320',
          span: 'small',
          imageKey: 'chaap',
        },
        {
          id: 'classic-reshmi',
          name: 'Reshmi Kebab',
          price: 'Rs 220',
          span: 'small',
          imageKey: 'kebab',
        },
        {
          id: 'classic-kosha',
          name: 'Kosha Mangsho',
          description: 'Slow-braised mutton in deep caramelised gravy.',
          price: 'Rs 380',
          span: 'wide-right',
          imageKey: 'koshaMangsho',
        },
      ],
    },
    specials: [
      {
        id: 'special-feast',
        name: 'Royal Bengali Feast',
        badge: 'Feast for 2',
        description:
          'Biryani, chaap, raita, and mishti — the ultimate sharing platter for celebrations.',
        price: 'From Rs 899',
        meta: 'Combo',
        imageKey: 'feast',
      },
      {
        id: 'special-payesh',
        name: 'Kheer Payesh',
        badge: 'Sweet Ending',
        description:
          'Cardamom-scented rice pudding finished with reduced milk and nuts.',
        price: 'Rs 90',
        meta: 'Dessert',
        imageKey: 'payesh',
      },
    ],
  },

  /* ─── Outlets ─────────────────────────────────────────────────────────── */
  outlets: {
    hero: {
      eyebrow: 'Visit Us',
      title: 'Our Locations',
      subtitle:
        'Multi-outlet layout with HD interiors — ready for your real addresses and maps.',
      imageKey: 'outletsHero',
    },
    locations: [
      {
        id: 'flagship',
        name: 'Flagship Dining Room',
        shortName: 'Flagship (Heritage Lane)',
        label: 'Flagship',
        address: '12/A, Heritage Lane, City Center - 700019',
        compactAddress: '6, Heritage Lane, near Cultural Square, City Center - 700019',
        hours: '11:30 AM - 11:00 PM',
        phone: '+91 98765 43210',
        tel: '+919876543210',
        imageKey: 'outlet1',
      },
      {
        id: 'business-district',
        name: 'Business District',
        shortName: 'Business District',
        address: 'Infinity Tower, Ground Floor, Sector V, Tech Park - 700091',
        compactAddress: '11/16 EP Block, ground floor, Tech Park - 700091',
        hours: '12:00 PM - 11:30 PM',
        phone: '+91 98765 43211',
        tel: '+919876543211',
        imageKey: 'outlet2',
      },
      {
        id: 'waterfront',
        name: 'Waterfront Terrace',
        shortName: 'Waterfront Terrace',
        address: 'Ecosuite Business Park, Action Area II, New Town - 700156',
        compactAddress: '1st floor, Ecosuite Business Tower, Action Area IID - 700157',
        hours: '11:30 AM - 11:00 PM',
        phone: '+91 98765 43212',
        tel: '+919876543212',
        imageKey: 'outlet3',
      },
    ],
  },

  /* ─── Contact page ────────────────────────────────────────────────────── */
  contact: {
    hero: {
      eyebrow: 'Get In Touch',
      title: 'Contact Us',
      /** Use {{brand}} placeholder — replaced at runtime */
      subtitle:
        'Reach out to experience {{brand}} — a showcase of how restaurant inquiries, catering, and franchise forms can feel premium.',
    },
    office: {
      title: 'Corporate Office',
      lines: ['Heritage Estate,', 'City Center', 'India'],
    },
    phone: {
      title: 'Phone',
      display: '99039 75614',
      tel: '9903975614',
    },
    email: {
      title: 'Email',
      /** Falls back to brand.email if empty */
      address: '',
    },
    imageKey: 'contact',
    form: {
      title: 'Send an Inquiry',
      fields: {
        name: { label: 'Full Name', placeholder: 'Your Name' },
        phone: { label: 'Phone Number', placeholder: 'Your Phone' },
        email: { label: 'Email Address', placeholder: 'your@email.com' },
        subject: {
          label: 'Subject',
          options: [
            'General Inquiry',
            'Bulk Ordering / Catering',
            'Feedback',
            'Franchise Opportunities',
          ],
        },
        message: { label: 'Your Message', placeholder: 'How can we serve you today?' },
      },
      submitLabel: 'Send Message',
    },
  },

  /* ─── Showcase customizer (FAB panel copy) ────────────────────────────── */
  showcase: {
    panelEyebrow: 'Showcase Demo',
    panelTitle: 'Customize Look',
    footerNote: 'Demo only — switch themes live to preview styles for restaurant owners.',
  },

  /* ─── Shared UI chrome (buttons, nav labels in components) ─────────────── */
  ui: {
    contactUs: 'Contact Us',
    customizeTheme: 'Customize theme',
    getDirections: 'Get Directions',
    directions: 'Directions',
    callNow: 'Call Now',
    scroll: 'Scroll',
    openNav: 'Open navigation',
    closeNav: 'Close navigation',
    mobileNav: 'Mobile navigation',
    closeLightbox: 'Close gallery',
    previousImage: 'Previous image',
    nextImage: 'Next image',
    openGalleryImage: 'View full screen',
    imageOf: 'of',
  },
}

/**
 * Resolve an image key to a full URL from siteConfig.images
 */
export const resolveImage = (imageKey) => {
  if (!imageKey) return ''
  if (imageKey.startsWith('http') || imageKey.startsWith('/') || imageKey.startsWith('data:')) {
    return imageKey
  }
  return siteConfig.images[imageKey] ?? ''
}

/**
 * Map a content item that uses imageKey → { ...item, image }
 */
export const withImage = (item) => {
  if (!item) return item
  const { imageKey, ...rest } = item
  return {
    ...rest,
    image: item.image ?? resolveImage(imageKey),
  }
}

export const withImages = (items = []) => items.map(withImage)

/**
 * Replace {{brand}} and similar placeholders in a string
 */
export const fillTemplate = (template, vars = {}) => {
  if (!template) return ''
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? '')
}

export default siteConfig
