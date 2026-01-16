import { ImageGallery } from "@/components/gallery/image-gallery";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Cake, Gift, PartyPopper, Baby, GraduationCap, Heart, Star, Sparkles } from "lucide-react";

// Static celebration cake images
const celebrationImages = Array.from({ length: 50 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  const ext = [34, 39].includes(i + 1) ? "png" : "jpg";
  return {
    _id: `celebration-${num}`,
    url: `/images/celebration-cakes/celebration-${num}.${ext}`,
    altText: `Celebration Cake ${i + 1}`,
  };
});

const occasions = [
  { name: "Birthday Parties", icon: Cake },
  { name: "Baby Showers", icon: Baby },
  { name: "Graduations", icon: GraduationCap },
  { name: "Anniversaries", icon: Heart },
  { name: "Corporate Events", icon: Star },
  { name: "Special Milestones", icon: PartyPopper },
  { name: "Bridal Showers", icon: Gift },
  { name: "Religious Celebrations", icon: Sparkles },
];

export default function CelebrationCakesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 gradient-luxury" />

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-rose/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-gold/10 rounded-full blur-3xl animate-pulse-soft animation-delay-500" />

        {/* Confetti-like decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-rose/40 rounded-full animate-float" />
          <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-gold/40 rounded-full animate-float animation-delay-300" />
          <div className="absolute bottom-1/3 left-1/3 w-4 h-4 bg-rose/30 rounded-full animate-float animation-delay-500" />
          <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-gold/50 rounded-full animate-float animation-delay-700" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 glass border border-rose/20 mb-6 animate-fade-in-down">
              <PartyPopper className="h-4 w-4 text-rose" />
              <span className="text-sm font-medium text-brown">Custom Creations for Every Occasion</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-brown mb-6 animate-fade-in-up">
              Celebration <span className="text-rose">Cakes</span>
            </h1>

            <p className="text-lg md:text-xl text-brown-light mb-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
              Birthdays, anniversaries, graduations, baby showers, and every
              occasion in between. Our custom celebration cakes make every
              moment special and unforgettable.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-200">
              <Button
                asChild
                size="lg"
                className="bg-rose hover:bg-rose-dark text-white shadow-elegant-lg hover:shadow-gold transition-all duration-300 hover:-translate-y-1"
              >
                <Link href="/contact">
                  Order Your Cake
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300"
              >
                <Link href="/cakes/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-brown/20 flex items-start justify-center pt-2">
            <div className="w-1.5 h-3 bg-brown/30 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block text-gold font-medium mb-4 tracking-wider uppercase text-sm">Our Portfolio</span>
            <h2 className="text-3xl md:text-4xl font-serif text-brown mb-4">
              Celebration Cake <span className="text-rose">Gallery</span>
            </h2>
            <p className="text-brown-light max-w-2xl mx-auto">
              From fun and whimsical to elegant and sophisticated, we create
              custom cakes for every type of celebration.
            </p>
          </div>

          <ImageGallery images={celebrationImages} columns={3} />
        </div>
      </section>

      {/* Occasions Section */}
      <section className="py-20 gradient-rose-cream relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-rose/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block text-gold font-medium mb-4 tracking-wider uppercase text-sm">We Celebrate Everything</span>
            <h2 className="text-3xl md:text-4xl font-serif text-brown mb-4">
              Perfect for Every <span className="text-rose">Occasion</span>
            </h2>
            <p className="text-brown-light max-w-2xl mx-auto">
              No matter what you&apos;re celebrating, we&apos;ll create a custom cake
              that perfectly captures the spirit of your special moment.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {occasions.map((occasion, index) => {
              const Icon = occasion.icon;
              return (
                <div
                  key={occasion.name}
                  className="group bg-white rounded-2xl p-6 text-center shadow-elegant hover:shadow-elegant-lg transition-all duration-300 hover-lift cursor-default"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose/10 mb-4 group-hover:bg-rose/20 group-hover:scale-110 transition-all duration-300">
                    <Icon className="h-6 w-6 text-rose" />
                  </div>
                  <span className="block text-brown font-medium text-sm">{occasion.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to Order Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block text-gold font-medium mb-4 tracking-wider uppercase text-sm">Simple Process</span>
              <h2 className="text-3xl md:text-4xl font-serif text-brown mb-4">
                How to <span className="text-rose">Order</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Share Your Vision",
                  description: "Tell us about your celebration, share inspiration photos, and let us know your flavor preferences.",
                },
                {
                  step: "02",
                  title: "Design & Quote",
                  description: "We'll create a custom design and provide a detailed quote based on your requirements.",
                },
                {
                  step: "03",
                  title: "Celebrate!",
                  description: "Pick up your stunning cake or have it delivered fresh for your special day.",
                },
              ].map((item, index) => (
                <div key={item.step} className="relative">
                  <div className="bg-gradient-to-br from-cream to-white rounded-2xl p-8 shadow-elegant hover:shadow-elegant-lg transition-all duration-300 hover-lift h-full">
                    <span className="absolute -top-4 -left-2 text-6xl font-serif text-gold/20 font-bold">
                      {item.step}
                    </span>
                    <div className="relative z-10">
                      <h3 className="font-serif text-xl text-brown mb-3">{item.title}</h3>
                      <p className="text-brown-light text-sm">{item.description}</p>
                    </div>
                  </div>

                  {/* Arrow for desktop */}
                  {index < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 transform translate-x-1/2 -translate-y-1/2 z-20">
                      <ArrowRight className="h-6 w-6 text-gold/40" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button
                asChild
                size="lg"
                className="bg-rose hover:bg-rose-dark text-white shadow-elegant transition-all duration-300 hover:-translate-y-0.5"
              >
                <Link href="/contact">
                  Start Your Order
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-dark-elegant text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border border-gold rounded-full" />
          <div className="absolute bottom-10 right-10 w-60 h-60 border border-gold rounded-full" />
          <div className="absolute top-1/2 right-1/4 w-20 h-20 border border-rose rounded-full" />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-gold text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              Make It Memorable
            </span>

            <h2 className="text-3xl md:text-4xl font-serif mb-6">
              Let&apos;s Make Your Celebration <span className="text-gold">Unforgettable</span>
            </h2>
            <p className="text-cream/80 mb-8">
              Every celebration deserves a cake that&apos;s as special as the moment.
              Contact us to bring your cake vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-rose hover:bg-rose-dark text-white shadow-elegant-lg hover:shadow-gold transition-all duration-300 hover:-translate-y-1"
              >
                <Link href="/contact">
                  Get a Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-gold text-gold hover:bg-gold hover:text-brown transition-all duration-300"
              >
                <Link href="/cakes/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
