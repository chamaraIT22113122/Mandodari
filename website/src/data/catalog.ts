import { assetUrl } from '../utils/assets';
export type CollectionSlug =
  | 'natural-beauty'
  | 'ceylon-spices'
  | 'tea-coffee'
  | 'handmade-bags'
  | 'handmade-hats';

export interface CollectionMeta {
  slug: CollectionSlug;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  image: string;
  imageCropClass?: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: CollectionSlug;
  categoryLabel: string;
  /** Real verified pricing from mandodariceylon.linker.store: null means "Price upon request" */
  priceLKR: number | null;
  priceLabel: string;
  availability: 'Available for Inquiry & Order';
  featured?: boolean;
  specialFeature?: boolean;
  image: string;
  secondaryImage?: string;
  imageCropClass?: string;
  shortDescription: string;
  fullDescription: string;
  ingredients: string[];
  usageNotes: string[];
  origin: string;
  originalUrl: string;
}

export const STORE_INFO = {
  brandName: 'Mandodari Ceylon (Pvt) Ltd',
  shortName: 'Mandodari Ceylon',
  founderName: 'Surangi Mandodari',
  instagramHandle: '@ceylonmandodari',
  instagramUrl: 'https://www.instagram.com/ceylonmandodari/',
  announcement:
    'Discover the essence of Ceylon — Naturally Inspired, Handmade with Love in Sri Lanka.',
  phoneDisplay: '+94 70 161 5777',
  whatsappNumber: '94701615777',
  email: 'mandodariceylon88@gmail.com',
  address: '787, 4k Waragoda Road, Peliyagoda, Gampaha 11830, Sri Lanka',
  originStatement:
    'Founded by Sri Lankan entrepreneur Surangi Mandodari five years ago with a single wooden soap mould handmade by her husband, Mandodari Ceylon crafts luxurious, all-natural oils, herbal remedies, authentic Ceylon spices, and hand-woven island fashion—sharing the goodness of Ceylon with the world.',
};

export interface InstagramPost {
  id: string;
  image: string;
  date: string;
  tag: string;
  caption: string;
  url: string;
}

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'exhibition-2026',
    image: assetUrl('/images/ig/ig-exhibition-2026.jpg'),
    date: 'Dec 2026',
    tag: 'Exhibition',
    caption:
      'Pakistan Lifestyle Exhibition — Sharing our handmade Sri Lankan natural skincare, spices, and island crafts.',
    url: 'https://www.instagram.com/ceylonmandodari/p/DhfKqUuCEpQ/',
  },
  {
    id: 'good-market-usa',
    image: assetUrl('/images/ig/ig-good-market-usa.jpg'),
    date: 'Dec 2026',
    tag: 'Good Market Sri Lanka',
    caption:
      'A Little Taste of Ceylon, Loved Across the World! Welcoming international visitors at Good Market Sri Lanka.',
    url: 'https://www.instagram.com/ceylonmandodari/p/DhIu8i8iGED/',
  },
  {
    id: 'nia-award',
    image: assetUrl('/images/ig/ig-nia-award.jpg'),
    date: 'Dec 2026',
    tag: 'NIA Awards',
    caption:
      'Honoured at the NIA Awards (Innovation & Commercialization) for promoting authentic handmade Ceylon products.',
    url: 'https://www.instagram.com/ceylonmandodari/p/DgiKs1ziKUH/',
  },
  {
    id: 'new-soap-collection',
    image: assetUrl('/images/ig/ig-new-soap-collection.jpg'),
    date: 'Nov 2026',
    tag: 'New Collection',
    caption:
      'Introducing our artisanal soap line: Charcoal Detox, Ceylon Ubtan (7 Herbs), Ceylon Coffee, Cinnamon Spice, Moringa & Kohomba, and Beetroot.',
    url: 'https://www.instagram.com/ceylonmandodari/p/DfulZYmk6h9/',
  },
  {
    id: 'wooden-mould',
    image: assetUrl('/images/ig/ig-wooden-mould.jpg'),
    date: 'Nov 2026',
    tag: '5-Year Heritage',
    caption:
      'Where it all began 5 years ago — our very first wooden soap mould handmade by Surangi’s husband.',
    url: 'https://www.instagram.com/ceylonmandodari/p/DgCrcyoIllf/',
  },
  {
    id: 'five-years-soap',
    image: assetUrl('/images/ig/ig-five-years-soap.jpg'),
    date: 'Nov 2026',
    tag: 'From Our Kitchen To You',
    caption:
      'Five years of handmade soap craftsmanship — Made with Love, Inspired by Nature.',
    url: 'https://www.instagram.com/ceylonmandodari/p/DgCrHiRiFvB/',
  },
];

export const COLLECTIONS: CollectionMeta[] = [
  {
    slug: 'natural-beauty',
    title: 'Natural Beauty & Cosmetics',
    shortTitle: 'Natural Beauty',
    eyebrow: 'Collection 01',
    description:
      'Chemical-free Ayurvedic oils, herbal soaps, botanical scrubs, soothing aloe vera gel, and nourishing lip care crafted in Sri Lanka.',
    image: assetUrl('/images/studio/studio-body-oil.jpg'),
  },
  {
    slug: 'ceylon-spices',
    title: 'Ceylon Spices',
    shortTitle: 'Ceylon Spices',
    eyebrow: 'Collection 02',
    description:
      'Authentic Sri Lankan herbal spice blends featuring True Ceylon Cinnamon, green cardamom, cloves, black pepper, and dried ginger.',
    image: assetUrl('/images/editorial-ceylon-spices.jpg'),
  },
  {
    slug: 'tea-coffee',
    title: 'Tea & Coffee',
    shortTitle: 'Tea & Coffee',
    eyebrow: 'Collection 03',
    description:
      'Single-origin Ceylon black tea and bold island coffee harmoniously infused with traditional aromatic Sri Lankan spices.',
    image: assetUrl('/images/ceylon-spices-tea-mix.png'),
    imageCropClass: 'scale-[1.48]',
  },
  {
    slug: 'handmade-bags',
    title: 'Handmade Bags',
    shortTitle: 'Handmade Bags',
    eyebrow: 'Collection 04',
    description:
      'Sustainably hand-woven cane and natural rattan handbags celebrating timeless Sri Lankan artisanal craftsmanship.',
    image: assetUrl('/images/studio/studio-cane-handbag.jpg'),
  },
  {
    slug: 'handmade-hats',
    title: 'Handmade Hats',
    shortTitle: 'Handmade Hats',
    eyebrow: 'Collection 05',
    description:
      'Breathable artisanal sun hats hand-woven from 100% natural cane and sun-cured island palm leaves.',
    image: assetUrl('/images/natural-hats.png'),
    imageCropClass: 'scale-[1.42]',
  },
];

/**
 * Real product catalog migrated from mandodariceylon.linker.store archive.
 * Prices, descriptions, and ingredients reflect verified store data only.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'skin-therapy-body-oil',
    slug: 'skin-theropy-body-oil',
    sku: 'MN123',
    name: 'Skin Therapy Body Oil',
    category: 'natural-beauty',
    categoryLabel: 'Natural Beauty & Cosmetics',
    priceLKR: 1800,
    priceLabel: 'LKR 1,800 · 100ml',
    availability: 'Available for Inquiry & Order',
    featured: true,
    image: assetUrl('/images/studio/studio-body-oil.jpg'),
    secondaryImage: assetUrl('/images/skin-therapy-body-oil.png'),
    shortDescription:
      'Avocado, Sweet Almond, Olive & Virgin Coconut body massage oil for silky, fast-absorbing hydration.',
    fullDescription:
      'Restore your skin’s natural radiance with our Avocado & Sweet Almond Body Massage Oil. This natural blend combines the deep, vitamin-rich nourishment of Avocado oil with the softening and soothing properties of Sweet Almond, Olive, and Virgin Coconut oils. Its velvety texture provides a smooth glide for massage and absorbs quickly without leaving a heavy residue—ideal for daily use in warm climates.',
    ingredients: ['Avocado Oil', 'Sweet Almond Oil', 'Olive Oil', 'Virgin Coconut Oil'],
    usageNotes: [
      'Gently massage all over your body using long, soothing strokes after bathing.',
      'Ideal for daily hydration and calming evening relaxation.',
    ],
    origin: 'Sri Lanka',
    originalUrl: 'https://mandodariceylon.linker.store/products/skin-theropy-body-oil',
  },
  {
    id: 'ceylon-spices-tea-mix',
    slug: 'ceylon-spices-tea-mix',
    sku: 'MN_963',
    name: 'Ceylon Spices Tea Mix',
    category: 'tea-coffee',
    categoryLabel: 'Tea & Coffee',
    priceLKR: 850,
    priceLabel: 'LKR 850',
    availability: 'Available for Inquiry & Order',
    featured: true,
    specialFeature: true,
    image: assetUrl('/images/ceylon-spices-tea-mix.png'),
    secondaryImage: assetUrl('/images/hero-ceylon-sanctuary.jpg'),
    imageCropClass: 'scale-[1.36]',
    shortDescription:
      'Single-origin Ceylon black tea blended with True Ceylon Cinnamon, cardamom, cloves, pepper & ginger.',
    fullDescription:
      'Experience the true essence of a Sri Lankan spice garden with our authentic Ceylon Spices Tea Mix. We have blended robust, single-origin Ceylon black tea with a traditional mix of aromatic Sri Lankan spices headlined by True Ceylon Cinnamon, green cardamom, cloves, black pepper, and dried ginger. Bold, smooth, and deeply comforting—ideal for a classic masala chai or fragrant spiced black tea.',
    ingredients: [
      'Single-Origin Ceylon Black Tea',
      'True Ceylon Cinnamon',
      'Ceylon Cardamom',
      'Cloves',
      'Black Pepper',
      'Dried Ginger',
    ],
    usageNotes: [
      'Brew just like regular loose-leaf tea for a naturally spiced, aromatic cup.',
      'Enjoy plain or simmered with milk for traditional Sri Lankan spiced masala chai.',
    ],
    origin: 'Sri Lanka',
    originalUrl: 'https://mandodariceylon.linker.store/products/ceylon-spices-tea-mix',
  },
  {
    id: 'rosemary-hair-oil',
    slug: 'rosemary-hair-oil',
    sku: 'MN001',
    name: 'Rosemary Hair Oil',
    category: 'natural-beauty',
    categoryLabel: 'Natural Beauty & Cosmetics',
    priceLKR: 1800,
    priceLabel: 'LKR 1,800 · 100ml',
    availability: 'Available for Inquiry & Order',
    featured: true,
    image: assetUrl('/images/rosemary-hair-oil-clean.png'),
    secondaryImage: assetUrl('/images/skincare-gift-set.png'),
    shortDescription:
      'Botanical blend of Rosemary, Virgin Coconut, Olive, Almond, Castor, Fenugreek & Black Seed oils.',
    fullDescription:
      'Crafted to nourish your scalp and support healthy hair growth, Mandodari Rosemary Hair Oil unites pure Rosemary oil with Virgin Coconut, Olive, Almond, Castor, Fenugreek Seeds, and Black Seeds. Lightweight yet deeply nourishing, it helps strengthen hair roots, calm dandruff, and add natural lustre for all hair types.',
    ingredients: [
      'Rosemary Oil',
      'Virgin Coconut Oil',
      'Olive Oil',
      'Almond Oil',
      'Castor Oil',
      'Fenugreek Seeds',
      'Black Seed',
    ],
    usageNotes: [
      'Massage gently into the scalp and work through hair lengths.',
      'Leave on prior to washing to nourish follicles and condition strands.',
    ],
    origin: 'Sri Lanka',
    originalUrl: 'https://mandodariceylon.linker.store/products/rosemary-hair-oil',
  },
  {
    id: 'mandodari-handmade-herbal-soap',
    slug: 'mandodari-handmade-herbal-soap',
    sku: 'M10',
    name: 'Mandodari Handmade Herbal Soap',
    category: 'natural-beauty',
    categoryLabel: 'Natural Beauty & Cosmetics',
    priceLKR: null,
    priceLabel: 'Price upon request',
    availability: 'Available for Inquiry & Order',
    featured: true,
    image: assetUrl('/images/studio/studio-herbal-soap.jpg'),
    secondaryImage: assetUrl('/images/herbal-soap.jpeg'),
    shortDescription:
      'Chemical-free Ayurvedic soap enriched with Veniwel, Sandalwood, Red Sandalwood, Licorice & Turmeric.',
    fullDescription:
      'Experience the gentle touch of Mandodari Handmade Herbal Soap, crafted with a nourishing base of Coconut, Olive, and Castor oils and infused with Ceylon’s treasured herbs—Veniwel, White & Red Sandalwood, Licorice, and Turmeric. This chemical-free soap lathers softly, leaving skin refreshed, hydrated, and naturally radiant for daily use across all skin types.',
    ingredients: [
      'Veniwel',
      'Sandalwood & Red Sandalwood',
      'Licorice',
      'Turmeric',
      'Coconut, Olive & Castor Oils',
    ],
    usageNotes: [
      'Lather gently with water and massage over face and body.',
      'Rinse thoroughly and allow the bar to dry between uses.',
    ],
    origin: 'Sri Lanka',
    originalUrl: 'https://mandodariceylon.linker.store/products/mandodari-handmade-herbal-soap',
  },
  {
    id: 'herbal-scrub-pack',
    slug: 'herbal-scrub-pack',
    sku: 'MN_258',
    name: 'Herbal Scrub & Pack',
    category: 'natural-beauty',
    categoryLabel: 'Natural Beauty & Cosmetics',
    priceLKR: null,
    priceLabel: 'Price upon request',
    availability: 'Available for Inquiry & Order',
    featured: true,
    image: assetUrl('/images/editorial-herbal-scrub.jpg'),
    shortDescription:
      '2-in-1 exfoliating botanical polish and purifying Kaolin Clay mask for clear, radiant skin.',
    fullDescription:
      'Streamline your skincare ritual with our 2-in-1 Scrub & Pack. Fine, gentle natural exfoliants buff away dead skin cells and uneven texture, while purifying Kaolin Clay works as a mask to draw out excess oil and impurities from deep within pores—ideal for maintaining balanced, visibly brighter skin in warm, humid climates.',
    ingredients: ['Purifying Kaolin Clay', 'Fine Natural Exfoliants', 'Ceylon Herbal Extracts'],
    usageNotes: [
      'Apply evenly to damp skin and allow the Kaolin Clay pack to rest.',
      'Gently massage in circular motions to polish, then rinse cleanly with water.',
    ],
    origin: 'Sri Lanka',
    originalUrl: 'https://mandodariceylon.linker.store/products/herbal-scrub-pack',
  },
  {
    id: 'mandodari-aloe-vera-gel',
    slug: 'mandodari-aloe-vera-gel',
    sku: 'M12',
    name: 'Mandodari Aloe Vera Gel',
    category: 'natural-beauty',
    categoryLabel: 'Natural Beauty & Cosmetics',
    priceLKR: 1200,
    priceLabel: 'LKR 1,200 · 100g',
    availability: 'Available for Inquiry & Order',
    featured: false,
    image: assetUrl('/images/editorial-aloe-gel.jpg'),
    shortDescription:
      'Naturally extracted fresh Aloe Vera gel for cooling sunburn relief, hydration, and scalp care.',
    fullDescription:
      'Naturally extracted from fresh Aloe Vera leaves, Mandodari Aloe Vera Gel delivers soothing, cooling hydration for face, body, and hair. Ideal for calming sun-exposed skin, reducing irritation, and providing lightweight daily moisture for all skin types.',
    ingredients: ['Fresh Aloe Vera Leaf Extract'],
    usageNotes: [
      'Apply generously to clean face, sun-exposed skin, or hair as needed.',
      'Suitable for daily cooling and hydrating care.',
    ],
    origin: 'Sri Lanka',
    originalUrl: 'https://mandodariceylon.linker.store/products/mandodari-aloe-vera-gel',
  },
  {
    id: 'mandodari-ceylon-spice-coffee-mix',
    slug: 'mandodari-ceylon-spice-coffee-mix',
    sku: 'M14',
    name: 'Mandodari Ceylon Spice Coffee Mix',
    category: 'tea-coffee',
    categoryLabel: 'Tea & Coffee',
    priceLKR: null,
    priceLabel: 'Price upon request',
    availability: 'Available for Inquiry & Order',
    featured: true,
    image: assetUrl('/images/studio/studio-spice-coffee.jpg'),
    shortDescription:
      'Bold Ceylon Coffee infused with Ceylon Cinnamon, Cardamom, Cloves, Black Pepper & Dried Ginger.',
    fullDescription:
      'Experience the rich, bold character of Ceylon Coffee infused with the natural warmth of premium Sri Lankan spices. Combining Ceylon Coffee with True Ceylon Cinnamon, Cardamom, Cloves, Pepper, and Dried Ginger, this aromatic blend turns your daily coffee into a revitalizing, warming island ritual.',
    ingredients: [
      'Ceylon Coffee',
      'Ceylon Cinnamon',
      'Cardamom',
      'Cloves',
      'Black Pepper',
      'Dried Ginger',
    ],
    usageNotes: [
      'Brew just like regular ground coffee for a naturally spiced, aromatic cup.',
      'Enjoy black or with warm milk.',
    ],
    origin: 'Sri Lanka',
    originalUrl: 'https://mandodariceylon.linker.store/products/mandodari-ceylon-spice-coffee-mix',
  },
  {
    id: 'mandodari-ceylon-spice-mix',
    slug: 'mandodari-ceylon-spice-mix',
    sku: 'M15',
    name: 'Mandodari Ceylon Spice Mix',
    category: 'ceylon-spices',
    categoryLabel: 'Ceylon Spices',
    priceLKR: null,
    priceLabel: 'Price upon request',
    availability: 'Available for Inquiry & Order',
    featured: true,
    image: assetUrl('/images/editorial-ceylon-spices.jpg'),
    shortDescription:
      'Pure Sri Lankan blend of Ceylon Cinnamon, Cardamom, Cloves, Pepper & Dried Ginger for drinks & cooking.',
    fullDescription:
      'A pure combination of Ceylon Cinnamon, Cardamom, Cloves, Black Pepper, and Dried Ginger crafted to elevate both beverages and culinary dishes. Just half a teaspoon per cup enriches milk tea, coffee, or plain tea, while lending authentic Sri Lankan warmth to curries, soups, and bakes.',
    ingredients: [
      'Ceylon Cinnamon',
      'Ceylon Cardamom',
      'Ceylon Cloves',
      'Ceylon Pepper',
      'Ceylon Dried Ginger',
    ],
    usageNotes: [
      'Stir ½ teaspoon into milk tea, coffee, or plain tea for a warming spiced flavour.',
      'Use in curries, soups, and baking for authentic Sri Lankan aroma.',
    ],
    origin: 'Sri Lanka',
    originalUrl: 'https://mandodariceylon.linker.store/products/mandodari-ceylon-spice-mix',
  },
  {
    id: 'mandodari-lip-balm',
    slug: 'mandodari-nourishing-lip-balm',
    sku: 'MN_LB1',
    name: 'Mandodari Nourishing Lip Balm',
    category: 'natural-beauty',
    categoryLabel: 'Natural Beauty & Cosmetics',
    priceLKR: 1200,
    priceLabel: 'LKR 1,200',
    availability: 'Available for Inquiry & Order',
    featured: false,
    image: assetUrl('/images/studio/studio-lip-balm.jpg'),
    secondaryImage: assetUrl('/images/lip-balm.png'),
    shortDescription:
      'Natural botanical lip balm crafted to soften, protect, and nourish dry lips daily.',
    fullDescription:
      'A gentle, natural lip care essential crafted in Sri Lanka to condition dry lips and leave a soft, comfortable finish throughout the day.',
    ingredients: ['Natural Plant Oils & Botanical Butters'],
    usageNotes: ['Apply evenly onto lips whenever needed for lasting softness.'],
    origin: 'Sri Lanka',
    originalUrl: 'https://mandodariceylon.linker.store/',
  },
  {
    id: 'mandodari-lip-oil',
    slug: 'mandodari-lip-oil',
    sku: 'MN_LO1',
    name: 'Mandodari Lip Oil',
    category: 'natural-beauty',
    categoryLabel: 'Natural Beauty & Cosmetics',
    priceLKR: 950,
    priceLabel: 'LKR 950',
    availability: 'Available for Inquiry & Order',
    featured: false,
    image: assetUrl('/images/studio/studio-lip-oil.jpg'),
    shortDescription:
      'Lightweight botanical lip oil that cushions lips with natural moisture and a delicate sheen.',
    fullDescription:
      'A lightweight, nourishing botanical lip oil formulated for everyday hydration and a smooth, luminous natural sheen.',
    ingredients: ['Natural Botanical Oils'],
    usageNotes: ['Glide directly onto bare lips or layer over lip colour for subtle shine.'],
    origin: 'Sri Lanka',
    originalUrl: 'https://mandodariceylon.linker.store/',
  },
  {
    id: 'handmade-cane-handbags',
    slug: 'handmade-cane-handbags',
    sku: 'M16',
    name: 'Handmade Cane Handbags',
    category: 'handmade-bags',
    categoryLabel: 'Handmade Bags',
    priceLKR: null,
    priceLabel: 'Price upon request',
    availability: 'Available for Inquiry & Order',
    featured: true,
    image: assetUrl('/images/studio/studio-cane-handbag.jpg'),
    secondaryImage: assetUrl('/images/cane-handbags.png'),
    shortDescription:
      'Sustainably hand-woven from natural Sri Lankan rattan and cane for timeless artisanal elegance.',
    fullDescription:
      'Discover the beauty of Mandodari Handmade Cane Handbags—sustainably crafted by Sri Lankan artisans from natural rattan and cane for a timeless, lightweight silhouette suited to coastal escapes and everyday living.',
    ingredients: ['100% Natural Rattan & Cane'],
    usageNotes: [
      'Wipe gently with a dry or slightly damp cloth.',
      'Store in a cool, dry place to preserve the natural woven finish.',
    ],
    origin: 'Sri Lanka',
    originalUrl: 'https://mandodariceylon.linker.store/products/handmade-cane-handbags',
  },
  {
    id: 'stylish-natural-hats',
    slug: 'stylish-natural-hats',
    sku: 'M17',
    name: 'Stylish Natural Hats',
    category: 'handmade-hats',
    categoryLabel: 'Handmade Hats',
    priceLKR: null,
    priceLabel: 'Price upon request',
    availability: 'Available for Inquiry & Order',
    featured: false,
    image: assetUrl('/images/natural-hats.png'),
    imageCropClass: 'scale-[1.42]',
    shortDescription:
      'Hand-woven from 100% natural cane and palm leaves for breathable sun protection and timeless style.',
    fullDescription:
      'Stay cool and effortlessly poised with Mandodari Stylish Natural Hats, hand-woven in Sri Lanka from 100% natural cane and palm leaves for breathable tropical sun protection.',
    ingredients: ['100% Natural Cane & Palm Leaves'],
    usageNotes: [
      'Handle gently by the brim to retain its woven silhouette.',
      'Keep dry and brush softly after wear.',
    ],
    origin: 'Sri Lanka',
    originalUrl: 'https://mandodariceylon.linker.store/products/stylish-natural-hats',
  },
  {
    id: 'charcoal-detox-soap',
    slug: 'charcoal-detox-soap',
    sku: 'MC-SOAP-CHR',
    name: 'Charcoal Detox Soap',
    category: 'natural-beauty',
    categoryLabel: 'Natural Beauty & Cosmetics',
    priceLKR: null,
    priceLabel: 'Price upon request',
    availability: 'Available for Inquiry & Order',
    image: assetUrl('/images/studio/studio-soap-charcoal.jpg'),
    secondaryImage: assetUrl('/images/ig/soap-charcoal.jpg'),
    shortDescription:
      'Deep cleanse naturally — draws out dirt, excess oil, and impurities for fresh, clear skin.',
    fullDescription:
      'Charcoal Detox Soap – Deep Cleanse, Naturally! Helps cleanse away dirt, excess oil and impurities, leaving your skin feeling fresh, clean and refreshed—100% handmade in Sri Lanka.',
    ingredients: ['Activated Charcoal', 'Virgin Coconut Oil', 'Olive & Castor Oils'],
    usageNotes: [
      'Lather gently with water and massage over face and body.',
      'Rinse thoroughly and rest on a dry wooden soap dish.',
    ],
    origin: 'Sri Lanka',
    originalUrl: 'https://www.instagram.com/ceylonmandodari/p/DfulGDfCAM3/',
  },
  {
    id: 'ceylon-ubtan-soap',
    slug: 'ceylon-ubtan-7-herbal-goodness-soap',
    sku: 'MC-SOAP-UBT',
    name: 'Ceylon Ubtan – 7 Herbal Goodness Soap',
    category: 'natural-beauty',
    categoryLabel: 'Natural Beauty & Cosmetics',
    priceLKR: null,
    priceLabel: 'Price upon request',
    availability: 'Available for Inquiry & Order',
    image: assetUrl('/images/studio/studio-soap-ubtan.jpg'),
    secondaryImage: assetUrl('/images/ig/soap-ubtan.jpg'),
    shortDescription:
      'Enriched with 7 natural herbal ingredients to gently cleanse, exfoliate, and refresh your skin.',
    fullDescription:
      'Ceylon Ubtan – 7 Herbal Goodness! Enriched with 7 natural herbal ingredients to gently cleanse, exfoliate and refresh your skin with traditional Sri Lankan botanical care.',
    ingredients: ['7 Traditional Ceylon Ubtan Herbs', 'Natural Plant Oils'],
    usageNotes: ['Lather daily onto damp skin for a natural botanical glow.'],
    origin: 'Sri Lanka',
    originalUrl: 'https://www.instagram.com/ceylonmandodari/p/Dfuk4zgCBUa/',
  },
  {
    id: 'moringa-kohomba-soap',
    slug: 'moringa-kohomba-soap',
    sku: 'MC-SOAP-MRK',
    name: 'Moringa & Kohomba Herbal Soap',
    category: 'natural-beauty',
    categoryLabel: 'Natural Beauty & Cosmetics',
    priceLKR: null,
    priceLabel: 'Price upon request',
    availability: 'Available for Inquiry & Order',
    image: assetUrl('/images/studio/studio-soap-moringa.jpg'),
    secondaryImage: assetUrl('/images/ig/soap-moringa.jpg'),
    shortDescription:
      'Enriched with Sri Lankan Moringa and Kohomba (Neem) to gently cleanse and refresh skin.',
    fullDescription:
      'Moringa & Kohomba Herbal Soap – Nature’s Skin Care! Enriched with Moringa and Kohomba, gently cleanses your skin, leaving it feeling fresh and refreshed.',
    ingredients: ['Sri Lankan Moringa Leaf', 'Kohomba (Neem)', 'Coconut & Olive Oils'],
    usageNotes: ['Ideal for daily face and body cleansing across all skin types.'],
    origin: 'Sri Lanka',
    originalUrl: 'https://www.instagram.com/ceylonmandodari/p/DfukgTWE7tD/',
  },
  {
    id: 'beetroot-beauty-soap',
    slug: 'beetroot-beauty-soap',
    sku: 'MC-SOAP-BTR',
    name: 'Beetroot Beauty Soap',
    category: 'natural-beauty',
    categoryLabel: 'Natural Beauty & Cosmetics',
    priceLKR: null,
    priceLabel: 'Price upon request',
    availability: 'Available for Inquiry & Order',
    image: assetUrl('/images/ig/ig-new-soap-collection.jpg'),
    secondaryImage: assetUrl('/images/ig/soap-beetroot.jpg'),
    shortDescription:
      'A natural touch of beauty — gently cleanses your skin, leaving it feeling fresh and soft.',
    fullDescription:
      'Beetroot Soap – A Natural Touch of Beauty! Gently cleanses your skin, leaving it feeling fresh, soft and refreshed with antioxidant-rich natural Beetroot extract.',
    ingredients: ['Natural Beetroot Extract', 'Virgin Coconut Oil', 'Olive & Castor Oils'],
    usageNotes: ['Massage gently into damp skin daily and rinse with cool water.'],
    origin: 'Sri Lanka',
    originalUrl: 'https://www.instagram.com/ceylonmandodari/p/Dfukj9bk0dC/',
  },
  {
    id: 'ceylon-coffee-soap',
    slug: 'ceylon-coffee-soap',
    sku: 'MC-SOAP-COF',
    name: 'Ceylon Coffee Soap',
    category: 'natural-beauty',
    categoryLabel: 'Natural Beauty & Cosmetics',
    priceLKR: null,
    priceLabel: 'Price upon request',
    availability: 'Available for Inquiry & Order',
    image: assetUrl('/images/ig/soap-coffee.jpg'),
    shortDescription:
      'Wake up your skin — gently exfoliates, cleanses, and leaves skin feeling smooth and refreshed.',
    fullDescription:
      'Ceylon Coffee Soap – Wake Up Your Skin! Gently exfoliates, cleanses and leaves your skin feeling fresh, smooth and refreshed using authentic Sri Lankan coffee.',
    ingredients: ['Authentic Ceylon Coffee', 'Natural Botanical Oils'],
    usageNotes: ['Massage over body in circular motions to gently exfoliate and refresh.'],
    origin: 'Sri Lanka',
    originalUrl: 'https://www.instagram.com/ceylonmandodari/p/DfukwhpCJwn/',
  },
  {
    id: 'ceylon-cinnamon-spice-soap',
    slug: 'ceylon-cinnamon-spice-soap',
    sku: 'MC-SOAP-CIN',
    name: 'Ceylon Cinnamon Spice Soap',
    category: 'natural-beauty',
    categoryLabel: 'Natural Beauty & Cosmetics',
    priceLKR: null,
    priceLabel: 'Price upon request',
    availability: 'Available for Inquiry & Order',
    image: assetUrl('/images/journal-cinnamon-harvest.jpg'),
    secondaryImage: assetUrl('/images/ig/soap-cinnamon.jpg'),
    shortDescription:
      'A touch of spice, a touch of nature — warmth of traditional Ceylon cinnamon for refreshed skin.',
    fullDescription:
      'Ceylon Cinnamon Spice Soap – A Touch of Spice, A Touch of Nature! Crafted with the warmth of traditional True Ceylon Cinnamon to gently cleanse and invigorate your skin.',
    ingredients: ['True Ceylon Cinnamon', 'Natural Botanical Oils'],
    usageNotes: ['Lather gently onto damp skin and rinse thoroughly.'],
    origin: 'Sri Lanka',
    originalUrl: 'https://www.instagram.com/ceylonmandodari/p/DfukUMwiBeO/',
  },
  {
    id: 'natural-face-oil',
    slug: 'natural-face-oil',
    sku: 'MC-FO-01',
    name: 'Rosehip Botanical Face Oil',
    category: 'natural-beauty',
    categoryLabel: 'Natural Beauty & Cosmetics',
    priceLKR: 1500,
    priceLabel: 'LKR 1,500 · 30ml',
    availability: 'Available for Inquiry & Order',
    featured: true,
    image: assetUrl('/images/studio/studio-face-oil.jpg'),
    secondaryImage: assetUrl('/images/ig/face-oil-rosehip.jpg'),
    shortDescription:
      'Nourishing 30ml blend of Rosehip, Almond, Virgin Coconut, Apricot & Olive oils for luminous skin.',
    fullDescription:
      'Crafted with pure Rosehip Oil, Sweet Almond Oil, Virgin Coconut Oil, Apricot Oil, and Olive Oil, this lightweight facial elixir deeply nourishes and restores radiant, balanced skin.',
    ingredients: ['Rosehip Oil', 'Sweet Almond Oil', 'Virgin Coconut Oil', 'Apricot Oil', 'Olive Oil'],
    usageNotes: ['Warm 2–3 drops between palms and press gently onto cleansed damp skin at night.'],
    origin: 'Sri Lanka',
    originalUrl: 'https://www.instagram.com/ceylonmandodari/p/DXmHb5Ik3Tm/',
  },
  {
    id: 'botanical-perfume-oil',
    slug: 'botanical-perfume-oil',
    sku: 'MC-PO-01',
    name: 'Botanical Perfume Oil Roll-On (6ml)',
    category: 'natural-beauty',
    categoryLabel: 'Natural Beauty & Cosmetics',
    priceLKR: 900,
    priceLabel: 'LKR 900 · 6ml',
    availability: 'Available for Inquiry & Order',
    featured: true,
    image: assetUrl('/images/studio/studio-perfume-oil.jpg'),
    secondaryImage: assetUrl('/images/ig/perfume-oil-rollon.jpg'),
    shortDescription:
      'Alcohol-free, long-lasting essential-oil roll-on in 3 signature scents: CALM (Lavender), AMORE (Jasmine), EARTH (Sandalwood).',
    fullDescription:
      'Hand-blended without harsh alcohol, our 6ml Botanical Perfume Oil Roll-Ons deliver a refined, long-lasting natural fragrance in three distinct Sri Lankan editions: CALM – Lavender Bloom, AMORE – Jasmine Noir, and EARTH – Sacred Sandalwood.',
    ingredients: ['Pure Botanical Essential Oils (Lavender / Jasmine / Sandalwood)', 'Natural Carrier Oil'],
    usageNotes: ['Roll gently onto wrists, behind ears, and neck pulse points.'],
    origin: 'Sri Lanka',
    originalUrl: 'https://www.instagram.com/ceylonmandodari/p/DYB7LMKkwxA/',
  },
  {
    id: 'ceylon-healing-clay',
    slug: 'ceylon-healing-clay',
    sku: 'MC-HC-01',
    name: 'Ceylon Healing Clay',
    category: 'natural-beauty',
    categoryLabel: 'Natural Beauty & Cosmetics',
    priceLKR: 800,
    priceLabel: 'LKR 800 · 100g',
    availability: 'Available for Inquiry & Order',
    image: assetUrl('/images/studio/studio-healing-clay.jpg'),
    secondaryImage: assetUrl('/images/ig/ceylon-healing-clay.jpg'),
    shortDescription:
      'Traditional Sri Lankan purifying clay mask with Sandalwood, Welmee (Licorice), and Multhani Mitti.',
    fullDescription:
      'Crafted with Sandalwood, Welmee (Licorice), and mineral-rich Multhani Mitti, Mandodari Ceylon Healing Clay draws out impurities and excess oil while leaving skin calm, smooth, and radiant.',
    ingredients: ['Sandalwood', 'Welmee (Licorice)', 'Multhani Mitti (Fuller’s Earth)'],
    usageNotes: [
      'Mix with rose water or plain water into a smooth paste, apply evenly for 10 minutes, and rinse cleanly.',
    ],
    origin: 'Sri Lanka',
    originalUrl: 'https://www.instagram.com/ceylonmandodari/p/DXmHeMEk4kJ/',
  },
];
