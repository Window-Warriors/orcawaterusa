export type Lang = 'en' | 'es';

type Link = { label: string; href: string };
type NavItem = { label: string; href?: string; children?: Link[] };

const en = {
  home: '/',
  contactUs: 'Contact Us',
  contactHref: '/#get-started',
  ctaLabel: 'Get Free Water Report',
  toggleMenu: 'Toggle menu',
  langSwitch: { label: '🇲🇽 ES', href: '/es/', aria: 'Language' },
  nav: [
    { label: 'Products', children: [
      { label: 'Whole Home Systems', href: '/products/' },
      { label: 'Water Softeners', href: '/products/#softeners/' },
      { label: 'RO Systems', href: '/products/#ro/' },
      { label: 'View All', href: '/products/' },
    ] },
    { label: 'Trade', href: '/trade/' },
    { label: 'Gallery', href: '/gallery/' },
    { label: 'About', href: '/#about/' },
    { label: 'Resources', children: [
      { label: 'How Softeners Work', href: '/resources/how-water-softeners-work/' },
      { label: 'Cost & ROI', href: '/resources/water-softener-cost-roi/' },
      { label: 'Salt vs Salt-Free', href: '/resources/salt-vs-salt-free/' },
    ] },
  ] as NavItem[],
  footer: {
    blurb: 'Official Orca Water franchise serving Houston & The Houston Metro. The best water at the best price, honestly.',
    cols: [
      { title: 'Products', links: [
        { label: 'Whole Home Systems', href: '/products/complete-home-system/' },
        { label: 'Water Softeners', href: '/water-softener/' },
        { label: 'Reverse Osmosis', href: '/products/7-stage-ro/' },
        { label: 'Pre-Filters', href: '/products/pre-sediment-filter/' },
      ] },
      { title: 'Resources', links: [
        { label: 'How Softeners Work', href: '/resources/how-water-softeners-work/' },
        { label: 'Cost & ROI', href: '/resources/water-softener-cost-roi/' },
        { label: 'Salt vs Salt-Free', href: '/resources/salt-vs-salt-free/' },
        { label: 'Gallery', href: '/gallery/' },
      ] },
      { title: 'Service Areas', links: [
        { label: 'Houston', href: '/houston/' },
        { label: 'Conroe', href: '/conroe/' },
        { label: 'The Woodlands', href: '/woodlands/' },
        { label: 'Katy', href: '/katy/' },
        { label: 'Sugar Land', href: '/sugar-land/' },
        { label: 'Pearland', href: '/pearland/' },
      ] },
      { title: 'Company', links: [
        { label: 'About Us', href: '/#about/' },
        { label: 'Reviews', href: '/#reviews/' },
        { label: 'FAQ', href: '/#faq/' },
        { label: 'Contact', href: '/#contact/' },
      ] },
    ],
    copyright: '© 2026 Orca Water Co. Official Orca Water Franchise. All rights reserved.',
    legal: [
      { label: 'Privacy Policy', href: '/privacy-policy/' },
      { label: 'Terms of Service', href: '/terms-of-service/' },
      { label: 'Warranty', href: '/warranty/' },
    ],
  },
  callBar: { call: 'Call (281) 626-7059', callShort: 'Call Now', sub: 'Free Water Report' },
};

const es: typeof en = {
  home: '/es/',
  contactUs: 'Contáctanos',
  contactHref: '/es/#contact',
  ctaLabel: 'Prueba de Agua Gratis',
  toggleMenu: 'Toggle menu',
  langSwitch: { label: '🇺🇸 EN', href: '/', aria: 'Idioma' },
  nav: [
    { label: 'Productos', children: [
      { label: 'Sistemas para el Hogar', href: '/es/products/' },
      { label: 'Suavizadores de Agua', href: '/es/products/#softeners/' },
      { label: 'Sistemas de Ósmosis Inversa', href: '/es/products/#ro/' },
      { label: 'Ver Todos', href: '/es/products/' },
    ] },
    { label: 'Profesionales', href: '/es/trade/' },
    { label: 'Galería', href: '/es/gallery/' },
    { label: 'Nosotros', href: '/es/#about/' },
    { label: 'Recursos', children: [
      { label: 'Cómo Funcionan los Suavizadores', href: '/es/resources/how-water-softeners-work/' },
      { label: 'Costo y ROI', href: '/es/resources/water-softener-cost-roi/' },
      { label: 'Sal vs Sin Sal', href: '/es/resources/salt-vs-salt-free/' },
    ] },
  ],
  footer: {
    blurb: 'Franquicia oficial de Orca Water sirviendo Houston y el área metropolitana. La mejor agua al mejor precio, con honestidad.',
    cols: [
      { title: 'Productos', links: [
        { label: 'Sistemas para el Hogar', href: '/es/products/complete-home-system/' },
        { label: 'Suavizadores de Agua', href: '/es/water-softener/' },
        { label: 'Reverse Osmosis', href: '/es/products/7-stage-ro/' },
        { label: 'Pre-Filters', href: '/es/products/pre-sediment-filter/' },
      ] },
      { title: 'Recursos', links: [
        { label: 'Cómo Funcionan los Suavizadores', href: '/es/resources/how-water-softeners-work/' },
        { label: 'Costo y ROI', href: '/es/resources/water-softener-cost-roi/' },
        { label: 'Sal vs Sin Sal', href: '/es/resources/salt-vs-salt-free/' },
        { label: 'Galería', href: '/es/gallery/' },
      ] },
      { title: 'Áreas de Servicio', links: [
        { label: 'Houston', href: '/es/houston/' },
        { label: 'Conroe', href: '/es/conroe/' },
        { label: 'The Woodlands', href: '/es/woodlands/' },
        { label: 'Katy', href: '/es/katy/' },
        { label: 'Sugar Land', href: '/es/sugar-land/' },
        { label: 'Pearland', href: '/es/pearland/' },
      ] },
      { title: 'Empresa', links: [
        { label: 'Sobre Nosotros', href: '/es/#about/' },
        { label: 'Reseñas', href: '/es/#reviews/' },
        { label: 'Preguntas Frecuentes', href: '/es/#faq/' },
        { label: 'Contacto', href: '/es/#contact/' },
      ] },
    ],
    copyright: '© 2026 Orca Water Co. Franquicia oficial de Orca Water. Todos los derechos reservados.',
    legal: [
      { label: 'Política de Privacidad', href: '/es/privacy-policy/' },
      { label: 'Términos de Servicio', href: '/es/terms-of-service/' },
      { label: 'Garantía', href: '/es/warranty/' },
    ],
  },
  callBar: { call: 'Llama al (281) 626-7059', callShort: 'Llamar', sub: 'Prueba Gratis' },
};

export const t = (lang: Lang) => (lang === 'es' ? es : en);
