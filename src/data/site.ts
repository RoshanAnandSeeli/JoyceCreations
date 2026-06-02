export const siteConfig = {
  name: 'Joyce Creations',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  description:
    'Joyce Creations offers handcrafted bridal accessories and elegant handmade pieces for girls and women with a boutique, premium touch.',
  contact: {
    phoneDisplay: process.env.NEXT_PUBLIC_PHONE ?? '[ADD_PHONE]',
    phoneHref: process.env.NEXT_PUBLIC_PHONE ?? '',
    whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP ?? '[ADD_WHATSAPP]',
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP ?? '',
    email: process.env.NEXT_PUBLIC_EMAIL ?? '[ADD_EMAIL]',
    location: process.env.NEXT_PUBLIC_LOCATION ?? '[ADD_LOCATION]',
    instagramHref: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? '#contact',
    facebookHref: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? '#contact'
  },
  whatsappMessage: 'Hi Joyce Creations, I would like to inquire about a custom bridal accessory.'
} as const;

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' }
] as const;

function getDigits(input: string) {
  return input.replace(/\D/g, '');
}

export function getWhatsAppUrl(number: string, message = siteConfig.whatsappMessage) {
  const digits = getDigits(number);
  if (!digits) {
    return '#contact';
  }

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getTelUrl(phone: string) {
  const digits = getDigits(phone);
  if (!digits) {
    return '#contact';
  }

  return `tel:${digits}`;
}