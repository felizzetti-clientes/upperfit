const previewOrigin = 'https://upper-fit-academia.felizzetti389403.chatgpt.site';
const vercelDomain = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
const productionOrigin = process.env.NEXT_PUBLIC_SITE_ORIGIN || (vercelDomain ? 'https://' + vercelDomain : null);

export const business = {
  name: 'Upper Fit Academia',
  city: 'Joinville, SC',
  productionOrigin,
  origin: productionOrigin ?? previewOrigin,
  whatsapp: 'https://wa.me/5548988411621',
  phone: '+55 48 98841-1621',
  instagram: 'https://www.instagram.com/upperfit_academia/',
  instagramLabel: '@upperfit_academia',
  email: 'engjoinvillee@gmail.com',
  cnpj: '38.560.781/0001-41',
  map: 'https://www.google.com/maps/place/Upper+Fit/@-26.291313,-48.8464141,17z/data=!3m1!4b1!4m6!3m5!1s0x94deb1ca3f293c3b:0xf28350e07dc6fa83!8m2!3d-26.2913178!4d-48.8438338!16s%2Fg%2F11qk5nghfh',
  embed: 'https://maps.google.com/maps?q=-26.2913178,-48.8438338&z=16&output=embed',
  studioUrl: process.env.NEXT_PUBLIC_STUDIO_URL || 'https://felizzettistudios.com.br/',
  cref: process.env.NEXT_PUBLIC_CREF_PJ || '',
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || '',
  hours: [
    { days: 'Segunda a sábado · 24h', time: 'Das 5h de segunda às 20h de sábado, sem interrupção.' },
    { days: 'Domingos e feriados', time: 'Das 10h às 16h.' },
  ],
};

export const navigation = [
  { href: '/', label: 'Início' },
  { href: '/academia/', label: 'Academia' },
  { href: '/planos/', label: 'Planos' },
  { href: '/aulas/', label: 'Aulas' },
  { href: '/contato/', label: 'Contato' },
] as const;
