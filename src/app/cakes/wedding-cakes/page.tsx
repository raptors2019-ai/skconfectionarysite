import { ImageGallery } from "@/components/gallery/image-gallery";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Calendar, Palette, Sparkles } from "lucide-react";

// Static wedding cake images
const weddingImages = Array.from({ length: 50 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  const ext = [2, 4, 14, 37, 39].includes(i + 1)
    ? (i + 1 === 2 ? "png" : "jpeg")
    : "jpg";
  return {
    _id: `wedding-${num}`,
    url: `/images/wedding-cakes/wedding-${num}.${ext}`,
    altText: `Wedding Cake ${i + 1}`,
  };
});

const consultationSteps = [
  {
    icon: Calendar,
    title: "Book a Consultation",
    description: "Schedule your tasting session 3-6 months before your big day",
  },
  {
    icon: Palette,
    title: "Design Your Vision",
    description: "Share your theme, colors, and inspiration photos with us",
  },
  {
    icon: Heart,
    title: "Taste & Finalize",
    description: "Sample flavors and finalize your perfect wedding cake",
  },
];

export default function WeddingCakesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 gradient-luxury" />

        {/* Decorative elements */}
        <div className="absolute top-10 right-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-rose/10 rounded-full blur-3xl animate-pulse-soft animation-delay-500" />

        {/* Decorative rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-gold/10 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-gold/5 rounded-full" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 glass border border-gold/20 mb-6 animate-fade-in-down">
              <Sparkles className="h-4 w-4 text-gold" />
              <span className="text-sm font-medium text-brown">Bespoke Wedding Designs</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-brown mb-6 animate-fade-in-up">
              Wedding <span className="text-rose">Cakes</span>
            </h1>

            <p className="text-lg md:text-xl text-brown-light mb-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
              Your wedding day deserves a cake as beautiful and unique as your love story.
              From classic elegance to modern masterpieces, we create stunning centerpieces
              that taste as incredible as they look.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-200">
              <Button
                asChild
                size="lg"
                className="bg-rose hover:bg-rose-dark text-white shadow-elegant-lg hover:shadow-gold transition-all duration-300 hover:-translate-y-1"
              >
                <Link href="/contact">
                  Request a Consultation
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
              Wedding Cake <span className="text-rose">Gallery</span>
            </h2>
            <p className="text-brown-light max-w-2xl mx-auto">
              Browse our collection of wedding cakes. Each design is fully
              customizable to match your wedding theme and vision.
            </p>
          </div>

          <ImageGallery images={weddingImages} columns={3} />
        </div>
      </section>

      {/* Consultation Process */}
      <section className="py-20 gradient-rose-cream relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block text-gold font-medium mb-4 tracking-wider uppercase text-sm">How It Works</span>
            <h2 className="text-3xl md:text-4xl font-serif text-brown mb-4">
              Wedding Cake <span className="text-rose">Consultation</span>
            </h2>
            <p className="text-brown-light max-w-2xl mx-auto">
              We recommend booking your consultation at least 3-6 months before your wedding date.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {consultationSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="relative bg-white rounded-2xl p-8 text-center shadow-elegant hover:shadow-elegant-lg transition-all duration-300 hover-lift group"
                >
                  {/* Step number */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gold text-white text-sm font-bold flex items-center justify-center">
                    {index + 1}
                  </div>

                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rose/10 mb-6 group-hover:bg-rose/20 transition-colors duration-300">
                    <Icon className="h-8 w-8 text-rose" />
                  </div>

                  <h3 className="font-serif text-xl text-brown mb-3">{step.title}</h3>
                  <p className="text-brown-light text-sm">{step.description}</p>
                </div>
              );
            })}
          </div>

          {/* Connection lines */}
          <div className="hidden md:flex justify-center mt-[-100px] mb-8 px-20 relative z-0">
            <div className="w-1/3 border-b-2 border-dashed border-gold/30" />
            <div className="w-1/3 border-b-2 border-dashed border-gold/30" />
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            {/* Image */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-elegant-lg">
                <Image
                  src="/images/wedding-cakes/wedding-01.jpg"
                  alt="Wedding Cake Consultation"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Gold frame accent */}
                <div className="absolute inset-4 border-2 border-gold/30 rounded-2xl pointer-events-none" />
              </div>

              {/* Floating element */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-4 shadow-elegant-lg border border-cream">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-rose/10">
                    <Heart className="h-5 w-5 text-rose" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-brown">Made with Love</p>
                    <p className="text-xs text-brown-light">Every detail matters</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-serif text-brown">
                What to Expect at Your <span className="text-rose">Consultation</span>
              </h2>

              <p className="text-brown-light">
                During your consultation, we&apos;ll discuss everything needed to create
                your dream wedding cake:
              </p>

              <ul className="space-y-3">
                {[
                  "Your wedding theme and color palette",
                  "Design preferences and inspiration",
                  "Number of guests and serving sizes",
                  "Flavour options and taste testing",
                  "Delivery and setup details",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center mt-0.5">
                      <span className="text-gold text-sm">✦</span>
                    </span>
                    <span className="text-brown-light">{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-brown-light">
                Every wedding cake is custom-designed and priced based on size,
                complexity, and design elements.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button
                  asChild
                  className="bg-rose hover:bg-rose-dark text-white shadow-elegant transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Link href="/contact">
                    Schedule Consultation
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300"
                >
                  <Link href="/cakes/pricing">View Pricing Guide</Link>
                </Button>
              </div>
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
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif mb-6">
              Ready to Create Your <span className="text-gold">Dream Wedding Cake</span>?
            </h2>
            <p className="text-cream/80 mb-8">
              Let&apos;s bring your vision to life. Contact us to schedule your
              personalized consultation.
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
