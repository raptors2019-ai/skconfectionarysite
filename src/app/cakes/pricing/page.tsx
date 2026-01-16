"use client";

export const dynamic = "force-dynamic";

import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Info,
  Users,
  Cake,
  Sparkles,
  DollarSign,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";

// Default pricing if database is empty
const defaultPricing = {
  "single-tier": [
    { name: '6" Round', servings: "8-10 servings", price: 85 },
    { name: '8" Round', servings: "16-20 servings", price: 115 },
    { name: '10" Round', servings: "28-35 servings", price: 160 },
  ],
  "two-tier": [
    {
      name: '6" + 8"',
      servings: "24-30 servings",
      price: 220,
      description: "Perfect for intimate celebrations",
    },
    {
      name: '8" + 10"',
      servings: "44-55 servings",
      price: 300,
      description: "Great for medium gatherings",
    },
    {
      name: '6" + 8" + 10"',
      servings: "52-65 servings",
      price: 380,
      description: "Three-tier elegance",
    },
  ],
  "multi-tier": [
    {
      name: '6" + 8" + 10" + 12"',
      servings: "90-110 servings",
      price: 520,
      description: "Four-tier grandeur",
    },
    {
      name: '6" + 8" + 10" + 12" + 14"',
      servings: "130-160 servings",
      price: 700,
      description: "Five-tier showstopper",
    },
  ],
  "faux-tiers": [
    {
      name: "Faux Tier Addition",
      price: 45,
      description: "Decorated styrofoam tier for added height",
    },
  ],
  "slab-cakes": [
    { name: "Quarter Sheet", servings: "12-16 servings", price: 65 },
    { name: "Half Sheet", servings: "24-32 servings", price: 95 },
    { name: "Full Sheet", servings: "48-64 servings", price: 150 },
  ],
};

const categoryIcons: Record<string, typeof Cake> = {
  "single-tier": Cake,
  "two-tier": Cake,
  "multi-tier": Sparkles,
  "faux-tiers": Cake,
  "slab-cakes": Cake,
};

export default function PricingPage() {
  const pricing = useQuery(api.pricing.list, {});

  // Group pricing by category
  const groupedPricing = pricing?.reduce(
    (acc, item) => {
      const category = item.category;
      if (!acc[category]) acc[category] = [];
      acc[category].push(item);
      return acc;
    },
    {} as Record<string, typeof pricing>
  );

  const hasDbPricing = pricing && pricing.length > 0;

  const categoryTitles: Record<string, string> = {
    "single-tier": "Single Tier Cakes",
    "two-tier": "Two Tier Cakes",
    "multi-tier": "Multi-Tier Cakes",
    "faux-tiers": "Faux Tiers",
    "slab-cakes": "Slab Cakes",
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 gradient-luxury" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-rose/10 rounded-full blur-3xl animate-pulse-soft animation-delay-500" />

        {/* Decorative elements */}
        <div className="absolute top-20 left-[15%] text-gold/20 animate-float">
          <DollarSign className="h-12 w-12" />
        </div>
        <div className="absolute bottom-20 right-[20%] text-rose/20 animate-float animation-delay-300">
          <Cake className="h-10 w-10" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 glass border border-gold/20 mb-6 animate-fade-in-down">
              <DollarSign className="h-4 w-4 text-gold" />
              <span className="text-sm font-medium text-brown">Transparent Pricing</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-brown mb-6 animate-fade-in-up">
              Cake <span className="text-rose">Pricing</span>
            </h1>

            <p className="text-lg md:text-xl text-brown-light max-w-2xl mx-auto mb-6 animate-fade-in-up animation-delay-100">
              Our pricing is based on cake size, design complexity, and
              customization level. Below are our base prices to help you plan
              your budget.
            </p>

            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-white/80 glass border border-gold/20 text-sm text-brown-light animate-fade-in-up animation-delay-150">
              <Info className="h-5 w-5 text-gold flex-shrink-0" />
              <span>
                Custom designs, intricate details, and premium flavours may
                affect final pricing.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tables */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto space-y-16">
            {Object.entries(
              hasDbPricing ? groupedPricing! : defaultPricing
            ).map(([category, items], categoryIndex) => {
              const Icon = categoryIcons[category] || Cake;
              return (
                <div
                  key={category}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${categoryIndex * 100}ms` }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-rose/10 to-gold/10">
                      <Icon className="h-6 w-6 text-rose" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-serif text-brown">
                      {categoryTitles[category] || category}
                    </h2>
                  </div>

                  <div className="grid gap-4">
                    {(items as any[]).map((item, index) => (
                      <div
                        key={item.name || index}
                        className="bg-gradient-to-br from-cream/50 to-white rounded-2xl shadow-elegant hover:shadow-elegant-lg transition-all duration-300 p-6 group hover:-translate-y-0.5"
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex-1">
                            <h3 className="text-lg font-medium text-brown group-hover:text-rose transition-colors">
                              {item.name}
                            </h3>
                            {item.servings && (
                              <div className="flex items-center gap-1 text-sm text-gold mt-1">
                                <Users className="h-4 w-4" />
                                <span>{item.servings}</span>
                              </div>
                            )}
                            {item.description && (
                              <p className="text-sm text-brown-light mt-1">
                                {item.description}
                              </p>
                            )}
                          </div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-serif text-rose">
                              {typeof item.price === "number"
                                ? formatPrice(item.price)
                                : item.price}
                            </span>
                            <span className="text-sm text-brown-light">
                              starting
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-24 gradient-rose-cream relative overflow-hidden">
        <div className="absolute top-10 right-10 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-gold font-medium mb-4 tracking-wider uppercase text-sm">
                Important Details
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-brown">
                Good to <span className="text-rose">Know</span>
              </h2>
            </div>

            <div className="bg-white rounded-3xl shadow-elegant-lg p-8 space-y-6">
              {[
                {
                  title: "Deposits",
                  content:
                    "A 50% non-refundable deposit is required to secure your order date. The remaining balance is due upon pickup or before delivery.",
                },
                {
                  title: "Lead Time",
                  content:
                    "We recommend ordering at least 2 weeks in advance for celebration cakes and 3-6 months for wedding cakes.",
                },
                {
                  title: "Delivery",
                  content:
                    "Delivery is available within the Greater Toronto Area. Fees vary based on location and setup requirements.",
                },
                {
                  title: "Custom Quotes",
                  content:
                    "For elaborate designs, themed cakes, or special requests, please contact us for a personalized quote.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 pb-6 border-b border-cream last:border-0 last:pb-0"
                >
                  <div className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-brown mb-1">{item.title}</h3>
                    <p className="text-brown-light text-sm">{item.content}</p>
                  </div>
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
              Ready to Order Your <span className="text-gold">Dream Cake?</span>
            </h2>
            <p className="text-lg text-cream/80 mb-10">
              Contact us today to discuss your cake vision and get a personalized
              quote for your special occasion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-rose hover:bg-rose-dark text-white shadow-elegant-lg hover:shadow-gold transition-all duration-300 hover:-translate-y-1"
              >
                <Link href="/contact">
                  Request a Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 transition-all duration-300"
              >
                <Link href="/cakes/flavours">View Flavours</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
