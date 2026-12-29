import { Product, CollectionMeta, STORE_INFO } from '../data/catalog';

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setJsonLd(id: string, data: Record<string, unknown> | null) {
  const existing = document.getElementById(id);
  if (!data) {
    existing?.remove();
    return;
  }
  const script = (existing as HTMLScriptElement | null) ?? document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  if (!existing) document.head.appendChild(script);
}

export function updateStaticPageSeo(title: string, desc: string, pageName: string) {
  document.title = title;
  setMeta('meta[name="description"]', 'name', 'description', desc);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', desc);
  setJsonLd('dynamic-page-jsonld', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: window.location.origin },
      { '@type': 'ListItem', position: 2, name: pageName, item: window.location.href },
    ],
  });
}

export function updateHomeSeo() {
  const title = 'Mandodari Ceylon | The Essence of Ceylon — Natural Beauty, Spices & Craft';
  const desc = STORE_INFO.originStatement;
  document.title = title;
  setMeta('meta[name="description"]', 'name', 'description', desc);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', desc);
  setJsonLd('dynamic-page-jsonld', null);
}

export function updateCollectionSeo(collection: CollectionMeta | null) {
  const title = collection
    ? `${collection.title} | Mandodari Ceylon`
    : 'All Collections | Mandodari Ceylon';
  const desc = collection
    ? collection.description
    : 'Explore handmade Sri Lankan natural beauty, authentic Ceylon spices, tea & coffee blends, and hand-woven cane craft.';
  document.title = title;
  setMeta('meta[name="description"]', 'name', 'description', desc);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', desc);

  setJsonLd('dynamic-page-jsonld', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: window.location.origin },
      {
        '@type': 'ListItem',
        position: 2,
        name: collection ? collection.title : 'All Collections',
        item: window.location.href,
      },
    ],
  });
}

export function updateProductSeo(product: Product) {
  const title = `${product.name} | Mandodari Ceylon`;
  const desc = product.shortDescription;
  document.title = title;
  setMeta('meta[name="description"]', 'name', 'description', desc);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', desc);

  setJsonLd('dynamic-page-jsonld', {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: product.name,
        sku: product.sku,
        description: product.fullDescription,
        brand: {
          '@type': 'Brand',
          name: STORE_INFO.shortName,
        },
        countryOfOrigin: product.origin,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'LKR',
          ...(product.priceLKR ? { price: product.priceLKR } : {}),
          availability: 'https://schema.org/InStock',
          url: window.location.href,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: window.location.origin },
          {
            '@type': 'ListItem',
            position: 2,
            name: product.categoryLabel,
            item: `${window.location.origin}${import.meta.env.BASE_URL}collections/${product.category}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: product.name,
            item: window.location.href,
          },
        ],
      },
    ],
  });
}
