import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Instagram, Heart, Sparkles, Youtube } from "lucide-react";
import { TikTokIcon } from "@/components/icons/tiktok";

const navigation = {
  cakes: [
    { name: "Wedding Cakes", href: "/cakes/wedding-cakes" },
    { name: "Celebration Cakes", href: "/cakes/celebration-cakes" },
    { name: "Flavours", href: "/cakes/flavours" },
    { name: "Pricing", href: "/cakes/pricing" },
  ],
  desserts: [
    { name: "Dessert Menu", href: "/desserts/menu" },
    { name: "Packages", href: "/desserts/packages" },
  ],
  company: [
    { name: "About Us", href: "/about-us" },
    { name: "Contact", href: "/contact" },
    { name: "Shop", href: "/shop" },
  ],
};

const socialLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com/skconfectionery",
    icon: Instagram,
  },
  {
    name: "TikTok",
    href: "http://tiktok.com/@skconfectionery",
    icon: TikTokIcon,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCNjFXHIMHL7LyKDIXIlzeQQ",
    icon: Youtube,
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden">
      {/* Decorative top border */}
      <div className="h-1 bg-gradient-to-r from-cream via-gold to-rose" />

      {/* Main Footer */}
      <div className="bg-gradient-to-b from-brown to-brown-light text-white relative">
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-rose/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-4 space-y-6">
              <Link href="/" className="inline-block group">
                <Image
                  src="/images/logo/logo.png"
                  alt="SK Confectionery"
                  width={140}
                  height={108}
                  className="h-20 w-auto transition-transform duration-300 group-hover:scale-105 brightness-0 invert"
                />
              </Link>

              <p className="text-cream/80 text-sm leading-relaxed max-w-xs">
                Handcrafted custom cakes and desserts made with love in Brampton, Ontario.
                Creating sweet memories for weddings, celebrations, and every occasion.
              </p>

              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-white/10 hover:bg-rose text-cream hover:text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-gold"
                      aria-label={link.name}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-serif text-lg mb-5 flex items-center gap-2">
                <span className="text-gold text-sm">✦</span>
                Cakes
              </h3>
              <ul className="space-y-3">
                {navigation.cakes.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-cream/70 hover:text-gold text-sm transition-all duration-200 hover:pl-1 inline-block"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-serif text-lg mb-5 flex items-center gap-2">
                <span className="text-gold text-sm">✦</span>
                Desserts
              </h3>
              <ul className="space-y-3">
                {navigation.desserts.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-cream/70 hover:text-gold text-sm transition-all duration-200 hover:pl-1 inline-block"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <h3 className="font-serif text-lg mb-5 mt-8 flex items-center gap-2">
                <span className="text-gold text-sm">✦</span>
                Company
              </h3>
              <ul className="space-y-3">
                {navigation.company.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-cream/70 hover:text-gold text-sm transition-all duration-200 hover:pl-1 inline-block"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-4">
              <h3 className="font-serif text-lg mb-5 flex items-center gap-2">
                <span className="text-gold text-sm">✦</span>
                Contact Us
              </h3>

              <div className="space-y-4">
                <a
                  href="tel:4162622661"
                  className="group flex items-center gap-3 text-cream/70 hover:text-gold transition-all duration-200"
                >
                  <div className="p-2 rounded-lg bg-white/10 group-hover:bg-gold/20 transition-colors">
                    <Phone className="h-4 w-4" />
                  </div>
                  <span className="text-sm">(416) 262-2661</span>
                </a>

                <a
                  href="mailto:info@skconfectionery.ca"
                  className="group flex items-center gap-3 text-cream/70 hover:text-gold transition-all duration-200"
                >
                  <div className="p-2 rounded-lg bg-white/10 group-hover:bg-gold/20 transition-colors">
                    <Mail className="h-4 w-4" />
                  </div>
                  <span className="text-sm">info@skconfectionery.ca</span>
                </a>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=2120+North+Park+Dr+Unit+13+Brampton+Ontario"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-cream/70 hover:text-gold transition-all duration-200"
                >
                  <div className="p-2 rounded-lg bg-white/10 group-hover:bg-gold/20 transition-colors">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <span className="text-sm">
                    2120 North Park Dr. Unit #13
                    <br />
                    Brampton, Ontario
                  </span>
                </a>
              </div>

              {/* Business Hours Mini */}
              <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
                <p className="text-xs text-cream/50 mb-2">Business Hours</p>
                <p className="text-sm text-cream/80">
                  Tue-Fri: 12pm-8pm • Sat: 11am-7pm • Sun: 11am-5pm
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-cream/50">
              <p className="flex items-center gap-1">
                © {currentYear} SK Confectionery. Made with
                <Heart className="h-3.5 w-3.5 text-rose fill-rose mx-1" />
                in Brampton.
              </p>

              <div className="flex items-center gap-4">
                <Link href="/admin" className="hover:text-gold transition-colors">
                  Admin
                </Link>
                <span className="text-white/20">•</span>
                <span className="flex items-center gap-1 text-xs">
                  <Sparkles className="h-3 w-3 text-gold" />
                  Crafting Sweet Memories
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
