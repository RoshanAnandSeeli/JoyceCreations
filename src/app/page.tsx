import Image from 'next/image';
import {
  ArrowRight,
  BadgeCheck,
  Crown,
  Facebook,
  Flower2,
  Gem,
  HeartHandshake,
  Instagram,
  Layers3,
  Mail,
  MapPin,
  MessageCircleMore,
  Palette,
  PhoneCall,
  Quote,
  Scissors,
  Sparkles,
  Star
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/section-heading';
import { Separator } from '@/components/ui/separator';
import { SiteHeader } from '@/components/site-header';
import { getTelUrl, getWhatsAppUrl, siteConfig } from '@/data/site';

const featuredProducts = [
  {
    title: 'Ring Plates',
    description: 'Make your ring exchange feel extra special with a handcrafted plate designed to look beautiful in every photo.',
    image: '/placeholders/ring-plate.svg',
    icon: Gem
  },
  {
    title: 'Bridal Bouquets',
    description: 'Choose a bouquet that matches your style, your palette, and the feeling you want on your wedding day.',
    image: '/placeholders/bouquet.svg',
    icon: Flower2
  },
  {
    title: 'Tiaras',
    description: 'Add a graceful finishing touch that makes you feel polished, radiant, and picture-ready.',
    image: '/placeholders/tiara.svg',
    icon: Crown
  },
  {
    title: 'Boutonnieres',
    description: 'Complete the wedding look with a refined floral accent that keeps the whole party coordinated.',
    image: '/placeholders/boutonniere.svg',
    icon: BadgeCheck
  },
  {
    title: 'Flower Baskets',
    description: 'Give your flower girl a charming detail that adds sweetness to the aisle moment.',
    image: '/placeholders/flower-basket.svg',
    icon: Layers3
  },
  {
    title: 'Hair Accessories',
    description: 'Finish any look with delicate handmade pieces that feel special for weddings and celebrations.',
    image: '/placeholders/hair-accessory.svg',
    icon: Palette
  }
];

const galleryItems = [
  {
    title: 'Wedding Day Glow',
    category: 'Weddings',
    image: '/placeholders/gallery-1.svg',
    tall: true
  },
  {
    title: 'Bridal Details',
    category: 'Bridal Accessories',
    image: '/placeholders/gallery-2.svg',
    tall: false
  },
  {
    title: 'Custom Order Finish',
    category: 'Custom Orders',
    image: '/placeholders/gallery-3.svg',
    tall: false
  },
  {
    title: 'Decorative Keepsake',
    category: 'Decorative Pieces',
    image: '/placeholders/gallery-4.svg',
    tall: true
  },
  {
    title: 'Handmade Harmony',
    category: 'Weddings',
    image: '/placeholders/gallery-5.svg',
    tall: false
  }
];

const reasons = [
  {
    title: 'Made to Feel Special',
    description: 'Every piece is crafted to help you feel elegant, confident, and celebrated.',
    icon: HeartHandshake
  },
  {
    title: 'Built Around Your Style',
    description: 'Share your colors, theme, or inspiration, and we shape the design around you.',
    icon: Scissors
  },
  {
    title: 'Made for Bridal Moments',
    description: 'Our bridal focus helps you find pieces that feel right for the big day and beyond.',
    icon: Crown
  },
  {
    title: 'Details That Matter',
    description: 'From finishing touches to presentation, everything is designed to look polished and premium.',
    icon: Sparkles
  }
];

const testimonials = [
  {
    quote: 'I loved how the bouquet and ring plate matched my wedding vision perfectly. It felt personal and beautifully made.',
    name: 'Bride-to-be Placeholder',
    role: 'Wedding client'
  },
  {
    quote: 'The accessories made the event feel more cohesive and elegant. They photographed beautifully too.',
    name: 'Planner Placeholder',
    role: 'Wedding planner'
  },
  {
    quote: 'The whole ordering experience felt easy, and the final pieces looked even better in person than expected.',
    name: 'Customer Placeholder',
    role: 'Returning client'
  }
];

const whatsappUrl = getWhatsAppUrl(siteConfig.contact.whatsappNumber);

const contactItems = [
  { label: 'Phone', value: siteConfig.contact.phoneDisplay, href: getTelUrl(siteConfig.contact.phoneHref), icon: PhoneCall },
  { label: 'WhatsApp', value: siteConfig.contact.whatsappDisplay, href: whatsappUrl, icon: MessageCircleMore },
  { label: 'Email', value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, icon: Mail },
  { label: 'Location', value: siteConfig.contact.location, href: '#contact', icon: MapPin },
  { label: 'Instagram', value: siteConfig.contact.instagramHref, href: siteConfig.contact.instagramHref, icon: Instagram },
  { label: 'Facebook', value: siteConfig.contact.facebookHref, href: siteConfig.contact.facebookHref, icon: Facebook }
];

export default function Home() {
  return (
    <main id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 luxury-grid opacity-60" />
      <div className="absolute left-1/2 top-0 -z-10 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[#f3dfcf] blur-3xl opacity-50" />

      <SiteHeader />

      <section className="mx-auto grid w-full max-w-7xl gap-14 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-16">
        <Reveal className="flex flex-col justify-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#ead8ca] bg-white/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/70 shadow-sm">
            <Sparkles className="h-4 w-4 text-[#b68561]" />
            Bridal pieces made to impress
          </div>
          <h1 className="mt-6 max-w-2xl font-display text-5xl leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Bridal accessories that make you feel unforgettable
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink/74 sm:text-xl">
            Discover handcrafted accessories designed to complement your style, elevate your celebration, and leave a lasting impression.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="luxury" size="lg">
              <a href="#gallery">
                Shop the Collection
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                Start a Custom Order
              </a>
            </Button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { value: 'Feel confident', label: 'Choose pieces that flatter your look and your moment' },
              { value: 'Custom orders', label: 'Tell us your theme and we’ll shape it beautifully' },
              { value: 'Quick replies', label: 'Message us on WhatsApp for pricing and availability' }
            ].map((item) => (
              <div key={item.value} className="rounded-3xl border border-white/80 bg-white/70 p-4 shadow-sm">
                <div className="text-sm font-semibold text-ink">{item.value}</div>
                <div className="mt-1 text-sm leading-6 text-ink/68">{item.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="relative">
          <div className="absolute -left-4 top-8 hidden h-24 w-24 rounded-full border border-[#d9bbab]/70 bg-white/70 p-3 shadow-soft lg:block">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#f4e2d4]">
              <Star className="h-8 w-8 text-[#a36c4c]" />
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/80 p-4 shadow-glow">
            <div className="overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-[#fffdfb] via-[#f9eee4] to-[#f0d7c2] p-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="relative h-[21rem] overflow-hidden rounded-[1.4rem] sm:h-[28rem]">
                  <Image src="/placeholders/hero-wedding.svg" alt="Joyce Creations bridal hero placeholder" fill priority className="object-cover" />
                </div>
                <div className="grid gap-3">
                  <div className="relative h-[10rem] overflow-hidden rounded-[1.4rem]">
                    <Image src="/placeholders/bouquet.svg" alt="Bridal bouquet placeholder" fill className="object-cover" />
                  </div>
                  <div className="relative h-[10rem] overflow-hidden rounded-[1.4rem]">
                    <Image src="/placeholders/tiara.svg" alt="Bridal tiara placeholder" fill className="object-cover" />
                  </div>
                  <div className="rounded-[1.4rem] border border-white/70 bg-white/78 p-5 shadow-soft">
                    <div className="text-sm uppercase tracking-[0.28em] text-ink/55">Signature Message</div>
                    <p className="mt-3 font-display text-2xl leading-tight text-ink">
                      Love and passion handcrafted into bridal accessories to make your big day and every occasion special.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="about" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About Joyce Creations"
            title="Accessories designed to help you feel beautiful, polished, and ready for the spotlight"
            description="Joyce Creations creates handcrafted bridal accessories and handmade pieces for girls and women who want something elegant, personal, and easy to love."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {[
            {
              title: 'Handmade craftsmanship',
              description: 'Each accessory is made by hand so it feels thoughtful, refined, and unique to you.',
              icon: HeartHandshake
            },
            {
              title: 'Attention to detail',
              description: 'We pay attention to the small things so the final piece looks balanced and beautiful from every angle.',
              icon: Sparkles
            },
            {
              title: 'Customization options',
              description: 'You can customize colors, themes, and decorative accents to match your celebration perfectly.',
              icon: Scissors
            }
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <Card className="h-full p-1 transition duration-300 hover:-translate-y-1 hover:shadow-glow">
                <CardContent className="p-7">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f4e2d4] text-[#a36c4c] shadow-sm">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="mt-5 text-2xl font-display font-semibold">{item.title}</CardTitle>
                  <CardDescription className="mt-3 text-base leading-7">{item.description}</CardDescription>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="products" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Featured Products"
            title="Find the piece that completes your wedding look or makes the perfect gift"
            description="Browse handcrafted favorites designed to feel luxurious, photograph well, and bring a personal touch to your celebration."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product, index) => (
            <Reveal key={product.title} delay={index * 0.05}>
              <Card className="group h-full overflow-hidden border-white/80 p-3 transition duration-300 hover:-translate-y-1 hover:shadow-glow">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                  <Image src={product.image} alt={product.title} fill className="object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f5e7db] text-[#996646]">
                      <product.icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-xl font-display">{product.title}</CardTitle>
                  </div>
                  <CardDescription className="mt-4 text-[15px] leading-7">{product.description}</CardDescription>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="gallery" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Gallery"
            title="See the kind of moments your accessories can become part of"
            description="This gallery layout is made for wedding memories, customer photos, custom orders, and decorative details that deserve attention."
          />
        </Reveal>

        <div className="mt-14 columns-1 gap-6 sm:columns-2 xl:columns-3">
          {galleryItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.04}>
              <Card className="group mb-6 break-inside-avoid overflow-hidden border-white/80 p-3 transition duration-300 hover:-translate-y-1 hover:shadow-glow">
                <div className={`relative overflow-hidden rounded-[1.45rem] ${item.tall ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
                  <Image src={item.image} alt={item.title} fill className="object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </div>
                <CardContent className="p-5">
                  <div className="text-[11px] uppercase tracking-[0.28em] text-ink/50">{item.category}</div>
                  <h3 className="mt-2 font-display text-2xl text-ink">{item.title}</h3>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why customers come back for more"
            description="The experience is built around elegance, customization, and pieces that feel worth sharing and remembering."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {reasons.map((reason, index) => (
            <Reveal key={reason.title} delay={index * 0.05}>
              <Card className="h-full border-white/80 p-1 transition duration-300 hover:-translate-y-1 hover:shadow-glow">
                <CardContent className="p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f7ebdf] to-[#e8cdbb] text-[#986646] shadow-sm">
                    <reason.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="mt-5 text-2xl font-display">{reason.title}</CardTitle>
                  <CardDescription className="mt-3 text-base leading-7">{reason.description}</CardDescription>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Testimonials"
            title="Real experiences your future customers will want to share"
            description="These sample reviews can be replaced later with actual customer feedback and wedding day stories."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.06}>
              <Card className="h-full border-white/80 p-1 transition duration-300 hover:-translate-y-1 hover:shadow-glow">
                <CardContent className="p-7">
                  <Quote className="h-8 w-8 text-[#c69b77]" />
                  <p className="mt-5 text-lg leading-8 text-ink/78">{testimonial.quote}</p>
                  <Separator className="my-6" />
                  <div className="text-sm font-semibold text-ink">{testimonial.name}</div>
                  <div className="mt-1 text-sm text-ink/58">{testimonial.role}</div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-[#fffaf7] via-[#f6e7db] to-[#ebcfb8] p-8 shadow-glow sm:p-12">
            <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_top_right,rgba(255,255,255,0.8),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.6),transparent_28%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/65">
                  <Gem className="h-4 w-4 text-[#a76f4c]" />
                  Ready to order?
                </div>
                <h2 className="mt-5 max-w-xl font-display text-4xl leading-tight text-ink sm:text-5xl">
                  Let&apos;s make your bridal look feel complete
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-ink/72 sm:text-lg">
                  Share your idea with us and we’ll help you choose or customize the right accessory for your big day, event, or gift order.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Button asChild variant="luxury" size="lg" className="w-full">
                  <a href={whatsappUrl} target="_blank" rel="noreferrer">
                    <MessageCircleMore className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full">
                  <a href="#contact">
                    View Contact Details
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="contact" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Tell us what you need and we’ll help you bring it to life"
            description="Use the contact details below to ask about pricing, custom bridal requests, and order availability."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {contactItems.map((contact, index) => (
            <Reveal key={contact.label} delay={index * 0.04}>
              <Card className="h-full border-white/80 p-1 transition duration-300 hover:-translate-y-1 hover:shadow-glow">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5e7db] text-[#985f40]">
                    <contact.icon className="h-5 w-5" />
                  </div>
                  <div className="mt-5 text-[11px] uppercase tracking-[0.28em] text-ink/50">{contact.label}</div>
                  <a
                    href={contact.href}
                    target={contact.href.startsWith('http') ? '_blank' : undefined}
                    rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="mt-2 block text-lg font-semibold text-ink transition hover:text-[#a36c4c]"
                  >
                    {contact.value}
                  </a>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/70 bg-white/60">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
          <div>
            <div className="flex items-center gap-3 text-ink">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#f7e7dc] via-[#f0d3c1] to-[#d7aa84] shadow-soft">
                <Sparkles className="h-5 w-5 text-ink" />
              </span>
              <span>
                <span className="block font-display text-xl tracking-wide">Joyce Creations</span>
                <span className="block text-[11px] uppercase tracking-[0.28em] text-ink/55">Accessories that make the moment</span>
              </span>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-ink/70">
              Handcrafted bridal accessories designed to help you feel confident, elegant, and celebration-ready.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-ink/55">Quick Links</h3>
            <div className="mt-5 grid gap-3 text-sm text-ink/75">
              <a href="#about">About</a>
              <a href="#products">Featured Products</a>
              <a href="#gallery">Gallery</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-ink/55">Social Links</h3>
            <div className="mt-5 grid gap-3 text-sm text-ink/75">
              <a href={siteConfig.contact.instagramHref} target="_blank" rel="noreferrer" className="transition hover:text-ink">
                Instagram
              </a>
              <a href={siteConfig.contact.facebookHref} target="_blank" rel="noreferrer" className="transition hover:text-ink">
                Facebook
              </a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="transition hover:text-ink">
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/70 px-4 py-5 text-center text-sm text-ink/60 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Joyce Creations. All rights reserved.
        </div>
      </footer>
    </main>
  );
}