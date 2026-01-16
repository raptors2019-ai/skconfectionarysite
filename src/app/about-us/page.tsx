import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Heart,
  Award,
  Users,
  Clock,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Sparkles,
  Star,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SK Confectionery and our lead cake designer Sahajbir Kaur. Crafting custom cakes and desserts in Brampton, Ontario.",
};

const values = [
  {
    icon: Heart,
    title: "Made with Love",
    description:
      "Every creation is crafted with passion and attention to detail.",
  },
  {
    icon: Award,
    title: "Quality First",
    description:
      "We use only the finest ingredients to ensure exceptional taste.",
  },
  {
    icon: Users,
    title: "Customer Focused",
    description:
      "Your vision is our priority. We work closely with you to bring your ideas to life.",
  },
];

const milestones = [
  { year: "2019", title: "The Beginning", description: "Started baking from home for friends and family" },
  { year: "2020", title: "Growing Passion", description: "Expanded to take custom orders during the pandemic" },
  { year: "2021", title: "Professional Training", description: "Advanced cake decorating certifications earned" },
  { year: "2023", title: "SK Confectionery", description: "Opened our brick-and-mortar location in Brampton" },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 gradient-luxury" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-rose/10 rounded-full blur-3xl animate-pulse-soft animation-delay-500" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 glass border border-gold/20 mb-6 animate-fade-in-down">
              <Sparkles className="h-4 w-4 text-gold" />
              <span className="text-sm font-medium text-brown">Our Story</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-brown mb-6 animate-fade-in-up">
              About <span className="text-rose">SK Confectionery</span>
            </h1>

            <p className="text-lg md:text-xl text-brown-light max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
              Creating memorable moments with custom cakes and desserts since we
              opened our doors. Based in Brampton, Ontario, we serve the Greater
              Toronto Area with love and delicious treats.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-elegant-lg">
                <Image
                  src="/images/home/about-us.jpg"
                  alt="SK Confectionery Kitchen"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-4 border-2 border-gold/30 rounded-2xl pointer-events-none" />
              </div>

              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-elegant-lg border border-cream">
                <div className="text-center">
                  <span className="block text-4xl font-serif text-gold">5+</span>
                  <span className="text-sm text-brown-light">Years of Sweet Creations</span>
                </div>
              </div>

              <div className="absolute -top-4 -left-4 w-24 h-24 grid grid-cols-3 gap-2 opacity-30">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-gold" />
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <span className="inline-block text-gold font-medium tracking-wider uppercase text-sm">Our Journey</span>
              <h2 className="text-3xl md:text-4xl font-serif text-brown">
                A Story of Passion & <span className="text-rose">Sweet Dreams</span>
              </h2>
              <div className="space-y-4 text-brown-light">
                <p>
                  SK Confectionery was born from a deep love for baking and a
                  dream to share that passion with others. What started as baking
                  for family and friends has grown into a beloved bakery serving
                  the Brampton community and beyond.
                </p>
                <p>
                  Our founder, <strong className="text-brown">Sahajbir Kaur</strong>, discovered her love
                  for baking in her grandmother&apos;s kitchen. Those early
                  memories of mixing batter, decorating cookies, and the joy of
                  sharing homemade treats shaped her journey to becoming a
                  professional cake designer.
                </p>
                <p>
                  Today, SK Confectionery specializes in custom wedding cakes,
                  celebration cakes, and dessert tables. Each creation is made
                  with love, premium ingredients, and a commitment to making your
                  special moments even sweeter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 gradient-rose-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block text-gold font-medium mb-4 tracking-wider uppercase text-sm">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-serif text-brown mb-4">
              Key <span className="text-rose">Milestones</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gold/30" />

              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`relative flex items-center mb-12 last:mb-0 ${
                    index % 2 === 0 ? "justify-start" : "justify-end"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gold rounded-full border-4 border-white shadow-gold z-10" />

                  {/* Content card */}
                  <div
                    className={`w-5/12 bg-white rounded-2xl p-6 shadow-elegant hover:shadow-elegant-lg transition-all duration-300 hover-lift ${
                      index % 2 === 0 ? "text-right mr-auto pr-8" : "text-left ml-auto pl-8"
                    }`}
                  >
                    <span className="text-2xl font-serif text-gold">{milestone.year}</span>
                    <h3 className="font-serif text-lg text-brown mt-1">{milestone.title}</h3>
                    <p className="text-sm text-brown-light mt-2">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block text-gold font-medium mb-4 tracking-wider uppercase text-sm">What We Stand For</span>
            <h2 className="text-3xl md:text-4xl font-serif text-brown mb-4">
              Our <span className="text-rose">Values</span>
            </h2>
            <p className="text-brown-light max-w-2xl mx-auto">
              What drives us every day to create exceptional cakes and desserts.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="bg-gradient-to-br from-cream to-white rounded-2xl p-8 text-center shadow-elegant hover:shadow-elegant-lg transition-all duration-300 hover-lift group"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-rose/10 mb-6 group-hover:bg-rose/20 group-hover:scale-110 transition-all duration-300">
                    <Icon className="h-8 w-8 text-rose" />
                  </div>
                  <h3 className="font-serif text-xl text-brown mb-3">
                    {value.title}
                  </h3>
                  <p className="text-brown-light text-sm">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet the Baker Section */}
      <section className="py-24 gradient-luxury relative overflow-hidden">
        <div className="absolute top-10 left-10 w-64 h-64 bg-rose/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-gold/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div className="space-y-6 order-2 lg:order-1">
              <span className="inline-block text-gold font-medium tracking-wider uppercase text-sm">The Heart Behind It All</span>
              <h2 className="text-3xl md:text-4xl font-serif text-brown">
                Meet <span className="text-rose">Sahajbir Kaur</span>
              </h2>
              <p className="text-lg text-gold font-medium flex items-center gap-2">
                <Star className="h-5 w-5 fill-gold" />
                Lead Cake Designer & Owner
              </p>
              <div className="space-y-4 text-brown-light">
                <p>
                  With years of experience in cake design and a natural artistic
                  eye, Sahajbir brings creativity and precision to every cake she
                  creates. Her designs range from elegant and classic to fun and
                  whimsical, always tailored to each client&apos;s unique vision.
                </p>
              </div>

              <blockquote className="relative pl-6 border-l-4 border-gold italic text-brown-light">
                <span className="text-gold text-4xl absolute -top-4 -left-2">&ldquo;</span>
                I believe every celebration deserves a cake that&apos;s
                as special as the moment itself. When I see the joy on my
                clients&apos; faces, I know I&apos;m doing exactly what I was
                meant to do.
              </blockquote>

              <div className="pt-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-rose hover:bg-rose-dark text-white shadow-elegant hover:shadow-elegant-lg transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Link href="/contact">
                    Get in Touch
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="relative order-1 lg:order-2">
              <div className="aspect-square rounded-3xl bg-cream shadow-elegant-lg overflow-hidden max-w-md mx-auto">
                <Image
                  src="/images/home/about-us.jpg"
                  alt="Sahajbir Kaur - Lead Cake Designer"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-4 border-2 border-gold/30 rounded-2xl pointer-events-none" />
              </div>

              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-rose/20 rounded-full blur-2xl" />

              {/* Floating badge */}
              <div className="absolute -bottom-4 right-4 bg-white rounded-xl p-4 shadow-elegant-lg">
                <div className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-rose fill-rose" />
                  <span className="text-sm font-medium text-brown">Baking with Heart</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section className="py-24 gradient-dark-elegant text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border border-gold rounded-full" />
          <div className="absolute bottom-10 right-10 w-60 h-60 border border-gold rounded-full" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-gold text-sm font-medium mb-6">
              <MapPin className="h-4 w-4" />
              Visit Our Bakery
            </span>
            <h2 className="text-3xl md:text-4xl font-serif">
              Find Us in <span className="text-gold">Brampton</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Location */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="text-xl font-serif text-gold mb-6 flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Our Location
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="font-medium text-white mb-1">SK Confectionery</p>
                  <p className="text-cream/80">
                    2120 North Park Dr. Unit #13
                    <br />
                    Brampton, Ontario
                  </p>
                </div>
                <a
                  href="tel:4162622661"
                  className="flex items-center gap-3 text-cream/80 hover:text-gold transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  (416) 262-2661
                </a>
                <a
                  href="mailto:info@skconfectionery.ca"
                  className="flex items-center gap-3 text-cream/80 hover:text-gold transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  info@skconfectionery.ca
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="text-xl font-serif text-gold mb-6 flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Business Hours
              </h3>
              <div className="space-y-3">
                {[
                  { day: "Tuesday - Wednesday", hours: "12pm - 7pm" },
                  { day: "Thursday - Friday", hours: "12pm - 8pm" },
                  { day: "Saturday", hours: "11am - 7pm" },
                  { day: "Sunday", hours: "11am - 5pm" },
                  { day: "Monday", hours: "Closed" },
                ].map((item) => (
                  <div
                    key={item.day}
                    className="flex justify-between items-center py-2 border-b border-white/10 last:border-0"
                  >
                    <span className="text-cream/80">{item.day}</span>
                    <span
                      className={
                        item.hours === "Closed"
                          ? "text-rose font-medium"
                          : "text-white font-medium"
                      }
                    >
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="bg-rose hover:bg-rose-dark text-white shadow-elegant-lg hover:shadow-gold transition-all duration-300 hover:-translate-y-1"
            >
              <Link href="/contact">
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
