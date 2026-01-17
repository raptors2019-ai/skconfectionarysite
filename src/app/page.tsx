import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Heart, Award, Star, MapPin } from "lucide-react";
import { ServicesCarousel } from "@/components/home/services-carousel";
import { AboutFlipCard } from "@/components/home/about-flip-card";

const featuredServices = [
  {
    title: "Wedding Cakes",
    description: "Stunning custom designs for your perfect day",
    image: "/images/home/wedding-cakes-preview.jpg",
    href: "/cakes/wedding-cakes",
  },
  {
    title: "Shop Online",
    description: "Ready-to-order cakes & treats",
    image: "/images/home/shop-cakes.jpg",
    href: "/shop",
  },
  {
    title: "Custom Cakes",
    description: "Birthday, anniversary & celebrations",
    image: "/images/home/custom-cakes-preview.jpg",
    href: "/cakes/celebration-cakes",
  },
  {
    title: "Dessert Tables",
    description: "Elegant spreads for every occasion",
    image: "/images/home/desserts-preview.jpg",
    href: "/desserts/packages",
  },
];

// Hero collage images - grid of cake photos for background
const heroCollageImages = [
  "/images/celebration-cakes/celebration-01.jpg",
  "/images/wedding-cakes/wedding-01.jpg",
  "/images/celebration-cakes/celebration-09.jpg",
  "/images/wedding-cakes/wedding-02.png",
  "/images/celebration-cakes/celebration-05.jpg",
  "/images/wedding-cakes/wedding-05.jpg",
  "/images/celebration-cakes/celebration-03.jpg",
  "/images/wedding-cakes/wedding-03.jpg",
  "/images/celebration-cakes/celebration-07.jpg",
  "/images/celebration-cakes/celebration-10.jpg",
  "/images/wedding-cakes/wedding-10.jpg",
  "/images/celebration-cakes/celebration-15.jpg",
];

const features = [
  { icon: Heart, label: "Made with Love" },
  { icon: Award, label: "Premium Quality" },
  { icon: Star, label: "5-Star Rated" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col overflow-hidden">
      {/* Hero Section with Cake Montage Background */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Cake Collage Grid */}
        <div className="absolute inset-0 grid grid-cols-3 md:grid-cols-4 gap-1">
          {heroCollageImages.map((src, i) => (
            <div key={i} className="relative aspect-square overflow-hidden">
              <Image
                src={src}
                alt={`Cake ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 25vw"
                priority={i < 4}
              />
            </div>
          ))}
        </div>

        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-brown/60" />

        {/* Content */}
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight italic">
              Custom Cakes & Desserts for
              <br />
              <span className="text-gold">All your celebrations!</span>
            </h1>

            <p className="text-lg md:text-xl text-cream/90 max-w-2xl mx-auto">
              Handcrafted custom cakes and desserts made with love in Brampton,
              Ontario. From elegant wedding cakes to fun celebration treats, we
              bring your sweetest dreams to life.
            </p>

            {/* Features */}
            <div className="flex flex-wrap justify-center gap-6">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.label} className="flex items-center gap-2">
                    <div className="p-2 rounded-full bg-white/20">
                      <Icon className="h-4 w-4 text-gold" />
                    </div>
                    <span className="text-sm font-medium text-white">{feature.label}</span>
                  </div>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-rose hover:bg-rose-dark text-white shadow-lg transition-all duration-300 hover:-translate-y-1 text-base px-8"
              >
                <Link href="/contact">
                  Request a Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-white text-black hover:bg-white hover:text-brown transition-all duration-300 hover:-translate-y-1 text-base px-8"
              >
                <Link href="/shop">Shop Now</Link>
              </Button>
            </div>

            {/* Address Section */}
            <div className="pt-8">
              <a
                href="https://www.google.com/maps/search/?api=1&query=2120+North+Park+Dr+Unit+13+Brampton+Ontario"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-col items-center gap-2 text-white hover:text-gold transition-colors group"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-gold" />
                  <span className="text-xl md:text-2xl font-serif italic">Visit us at the Bakery!</span>
                </div>
                <span className="text-lg md:text-xl font-medium group-hover:underline">
                  2120 North Park Dr. Unit #13
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Services Carousel */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <span className="inline-block text-gold font-medium mb-4 tracking-wider uppercase text-sm">What We Offer</span>
            <h2 className="text-4xl md:text-5xl font-serif text-brown mb-6">
              Our <span className="text-rose">Services</span>
            </h2>
            <p className="text-lg text-brown-light">
              From custom wedding cakes to ready-to-order treats, we have something for every sweet occasion.
            </p>
          </div>

          {/* Carousel */}
          <div className="max-w-5xl mx-auto">
            <ServicesCarousel services={featuredServices} />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 lg:py-24 gradient-rose-cream relative overflow-hidden">
        {/* Decorative elements - hidden on mobile */}
        <div className="hidden lg:block absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="hidden lg:block absolute bottom-0 left-0 w-80 h-80 bg-rose/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center max-w-6xl mx-auto">
            {/* Interactive Flip Card (handles all content on mobile) */}
            <AboutFlipCard />

            {/* Content - Desktop only */}
            <div className="hidden lg:block space-y-8">
              <div>
                <span className="inline-block text-gold font-medium mb-4 tracking-wider uppercase text-sm">About Us</span>
                <h2 className="text-4xl md:text-5xl font-serif text-brown mb-6">
                  Meet <span className="text-rose">Sahajbir Kaur</span>
                </h2>
              </div>

              <div className="space-y-4 text-brown-light text-lg">
                <p>
                  Welcome to SK Confectionery! I&apos;m <strong className="text-brown">Sahajbir Kaur</strong>,
                  the heart and soul behind every creation here.
                </p>
                <p>
                  With a passion for baking that started in my grandmother&apos;s kitchen, I&apos;ve dedicated
                  myself to creating beautiful, delicious cakes that make every celebration special.
                </p>
              </div>

              {/* Quote */}
              <blockquote className="relative pl-6 border-l-4 border-gold italic text-brown-light">
                <span className="text-gold text-4xl absolute -top-4 -left-2">&ldquo;</span>
                Every cake I create is made with love, attention to detail, and the finest ingredients.
                Your celebration deserves something extraordinary.
              </blockquote>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-rose text-rose hover:bg-rose hover:text-white transition-all duration-300 hover:-translate-y-1"
              >
                <Link href="/about-us">
                  Learn Our Story
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Hidden on mobile */}
      <section className="hidden lg:block py-24 gradient-dark-elegant text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border border-gold rounded-full" />
          <div className="absolute bottom-10 right-10 w-60 h-60 border border-gold rounded-full" />
          <div className="absolute top-1/2 left-1/4 w-20 h-20 border border-gold rounded-full" />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-gold text-sm font-medium mb-8">
              <Sparkles className="h-4 w-4" />
              Let&apos;s Create Together
            </span>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6">
              Ready to Create Something{" "}
              <span className="text-gold">Extraordinary</span>?
            </h2>

            <p className="text-xl text-cream/80 mb-10 max-w-2xl mx-auto">
              Let&apos;s bring your cake vision to life. Whether you have a specific design in mind or
              need inspiration, we&apos;re here to make your celebration unforgettable.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-rose hover:bg-rose-dark text-white shadow-elegant-lg hover:shadow-gold transition-all duration-300 hover:-translate-y-1 text-lg px-10 py-6"
              >
                <Link href="/contact">
                  Start Your Order
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-gold text-gold hover:bg-gold hover:text-brown transition-all duration-300 hover:-translate-y-1 text-lg px-10 py-6"
              >
                <Link href="/cakes/wedding-cakes">View Gallery</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
