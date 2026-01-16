import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Check,
  Star,
  Sparkles,
  Crown,
  Users,
  Gift,
  HelpCircle,
  Heart,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Dessert Packages",
  description:
    "Elegant dessert table packages for weddings, parties, and special events. Custom dessert spreads by SK Confectionery in Brampton.",
};

const packages = [
  {
    name: "Intimate",
    description: "Perfect for small gatherings",
    serves: "15-20 guests",
    price: 185,
    icon: Star,
    popular: false,
    includes: [
      '6" buttercream cake',
      "12 cupcakes",
      "12 cakepops",
    ],
    note: "package includes text cake topper",
  },
  {
    name: "Party",
    description: "Great for medium celebrations",
    serves: "30-40 guests",
    price: 300,
    icon: Sparkles,
    popular: true,
    includes: [
      '6" buttercream cake (can upgrade to 8" cake)',
      "12 cupcakes",
      "12 donuts",
      "12 cakepops",
      "24 monogram cookies",
    ],
    note: "package includes text cake topper",
  },
  {
    name: "Celebration",
    description: "For memorable events",
    serves: "50-60 guests",
    price: 485,
    icon: Crown,
    popular: false,
    includes: [
      '8" buttercream cake (can upgrade to 2 tier cake)',
      "24 cupcakes",
      "24 cakepops",
      "24 monogram cookies",
      "24 donuts",
    ],
    note: "package includes cake topper",
  },
  {
    name: "Banquet",
    description: "For unforgettable grand events",
    serves: "80-100 guests",
    price: 900,
    icon: Users,
    popular: false,
    includes: [
      "2 tier buttercream cake",
      "36 cupcakes",
      "36 cakepops",
      "36 donuts",
      "36 monogram cookies",
      "36 chocolate dipped Oreos",
    ],
    note: "package includes cake topper",
  },
];

export default function DessertPackagesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 gradient-luxury" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-rose/10 rounded-full blur-3xl animate-pulse-soft animation-delay-500" />

        {/* Decorative icons */}
        <div className="absolute top-20 left-[10%] text-gold/20 animate-float">
          <Gift className="h-12 w-12" />
        </div>
        <div className="absolute bottom-20 right-[15%] text-rose/20 animate-float animation-delay-300">
          <Sparkles className="h-10 w-10" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 glass border border-gold/20 mb-6 animate-fade-in-down">
              <Gift className="h-4 w-4 text-gold" />
              <span className="text-sm font-medium text-brown">Event Packages</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-brown mb-6 animate-fade-in-up">
              Dessert <span className="text-rose">Packages</span>
            </h1>

            <p className="text-lg md:text-xl text-brown-light max-w-2xl mx-auto mb-6 animate-fade-in-up animation-delay-100">
              All packages include a buttercream cake with moderate detailing and
              desserts with colour coordinated decorations. Additional details and
              flowers will be subject to an extra charge.
            </p>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose/10 border border-rose/20 text-rose text-sm mb-4 animate-fade-in-up animation-delay-150">
              <Heart className="h-4 w-4 fill-rose" />
              Free text cake topper included with all packages!
            </div>

            <p className="text-sm text-brown-light italic animate-fade-in-up animation-delay-200">
              *prices subject to change without notice, please contact for an accurate quote*
            </p>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block text-gold font-medium mb-4 tracking-wider uppercase text-sm">
              Choose Your Package
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-brown mb-4">
              Our <span className="text-rose">Packages</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {packages.map((pkg, index) => {
              const Icon = pkg.icon;
              return (
                <div
                  key={pkg.name}
                  className={`relative bg-white rounded-3xl shadow-elegant hover:shadow-elegant-lg transition-all duration-500 overflow-hidden group animate-fade-in-up ${
                    pkg.popular ? "ring-2 ring-rose" : "border border-cream"
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {pkg.popular && (
                    <Badge className="absolute -top-0 left-1/2 -translate-x-1/2 bg-rose text-white px-4 py-1 rounded-b-lg rounded-t-none">
                      Most Popular
                    </Badge>
                  )}

                  {/* Header */}
                  <div className={`p-6 text-center ${pkg.popular ? "pt-8" : "pt-6"}`}>
                    <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-rose/10 to-gold/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-8 w-8 text-rose" />
                    </div>
                    <h3 className="text-2xl font-serif text-brown">
                      {pkg.name}
                    </h3>
                    <p className="text-brown-light text-sm">{pkg.description}</p>
                    <p className="text-gold font-medium text-sm mt-1 flex items-center justify-center gap-1">
                      <Users className="h-3 w-3" />
                      {pkg.serves}
                    </p>
                    <div className="mt-4">
                      <span className="text-xs text-brown-light uppercase tracking-wide">starting at</span>
                      <span className="block text-4xl font-serif text-rose">
                        ${pkg.price}
                      </span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-cream to-transparent mx-6" />

                  {/* Content */}
                  <div className="p-6">
                    <ul className="space-y-3">
                      {pkg.includes.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-brown-light"
                        >
                          <Check className="h-4 w-4 text-gold flex-shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-brown-light/70 italic mt-4">
                      *{pkg.note}
                    </p>
                    <Button
                      asChild
                      className={`w-full mt-6 transition-all duration-300 hover:-translate-y-0.5 ${
                        pkg.popular
                          ? "bg-rose hover:bg-rose-dark text-white shadow-elegant"
                          : "bg-brown hover:bg-brown-light text-white"
                      }`}
                    >
                      <Link href="/contact">Book This Package</Link>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Custom Packages */}
      <section className="py-24 gradient-rose-cream relative overflow-hidden">
        <div className="absolute top-10 right-10 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-3xl shadow-elegant-lg p-8 md:p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gold/10 mb-6">
                <Sparkles className="h-8 w-8 text-gold" />
              </div>
              <h2 className="text-2xl md:text-3xl font-serif text-brown mb-4">
                Create Your Own <span className="text-rose">Package</span>
              </h2>
              <p className="text-brown-light mb-4">
                Any changes to the above packages may vary package pricing. To create
                your own package, please visit the{" "}
                <Link href="/desserts/menu" className="text-rose font-medium hover:text-rose-dark underline underline-offset-2 transition-colors">
                  Desserts Menu
                </Link>{" "}
                page to select dessert items and combine them with cake and/or party decor.
              </p>
              <p className="text-brown-light mb-8">
                Please{" "}
                <Link href="/contact" className="text-rose font-medium hover:text-rose-dark underline underline-offset-2 transition-colors">
                  contact us
                </Link>{" "}
                for any custom package pricing.
              </p>
              <Button
                asChild
                size="lg"
                className="bg-rose hover:bg-rose-dark text-white shadow-elegant hover:shadow-elegant-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                <Link href="/contact">
                  Request Custom Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-rose/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-gold font-medium mb-4 tracking-wider uppercase text-sm">
                Got Questions?
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-brown">
                Frequently Asked <span className="text-rose">Questions</span>
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "How far in advance should I book?",
                  a: "We recommend booking at least 2-3 weeks in advance for dessert packages, and 4-6 weeks for larger events.",
                },
                {
                  q: "Can you accommodate dietary restrictions?",
                  a: "Yes! We offer vegan options for most items. Please mention any dietary requirements when booking.",
                },
                {
                  q: "Is delivery included?",
                  a: "Delivery is available for an additional fee based on location. Please contact us for delivery pricing.",
                },
                {
                  q: "Can I upgrade items in my package?",
                  a: "Absolutely! You can upgrade cake sizes or add additional items. We'll provide an updated quote for any modifications.",
                },
              ].map((faq, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-cream to-white rounded-2xl p-6 shadow-elegant hover:shadow-elegant-lg transition-all duration-300 group"
                >
                  <h3 className="font-medium text-brown mb-2 flex items-start gap-3">
                    <HelpCircle className="h-5 w-5 text-gold flex-shrink-0 mt-0.5" />
                    {faq.q}
                  </h3>
                  <p className="text-brown-light text-sm pl-8">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-dark-elegant text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border border-gold rounded-full" />
          <div className="absolute bottom-10 right-10 w-60 h-60 border border-gold rounded-full" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif mb-6">
              Ready to Make Your Event <span className="text-gold">Sweeter?</span>
            </h2>
            <p className="text-lg text-cream/80 mb-10">
              Contact us today to discuss your dessert package needs and let us help
              create a memorable spread for your special occasion.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-rose hover:bg-rose-dark text-white shadow-elegant-lg hover:shadow-gold transition-all duration-300 hover:-translate-y-1"
            >
              <Link href="/contact">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
