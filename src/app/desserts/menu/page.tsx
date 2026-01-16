"use client";

export const dynamic = "force-dynamic";

import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { ImageGallery } from "@/components/gallery/image-gallery";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Cake,
  Cookie,
  IceCream,
  Cherry,
  Sparkles,
  Gift,
  Heart,
} from "lucide-react";

// Default menu items if database is empty
const defaultMenuItems = [
  {
    category: "Macarons",
    icon: Cookie,
    description: "Delicate French confections in a rainbow of flavours",
    items: [
      { name: "Classic French Macarons", description: "Box of 12", price: 28 },
      { name: "Assorted Macarons", description: "Box of 24", price: 52 },
      { name: "Custom Macarons", description: "Per dozen, 2 dozen min", price: 26 },
    ],
  },
  {
    category: "Cupcakes",
    icon: Cake,
    description: "Perfectly frosted treats for any celebration",
    items: [
      { name: "Classic Cupcakes", description: "Per dozen", price: 36 },
      { name: "Premium Cupcakes", description: "Per dozen", price: 42 },
      { name: "Mini Cupcakes", description: "Per two dozen", price: 36 },
    ],
  },
  {
    category: "Cake Pops",
    icon: Cherry,
    description: "Bite-sized delights on a stick",
    items: [
      { name: "Classic Cake Pops", description: "Per dozen", price: 30 },
      { name: "Decorated Cake Pops", description: "Per dozen", price: 36 },
      { name: "Custom Themed", description: "Per dozen", price: 42 },
    ],
  },
  {
    category: "Other Treats",
    icon: IceCream,
    description: "Assorted sweets to complete your dessert table",
    items: [
      { name: "Chocolate Truffles", description: "Box of 12", price: 24 },
      { name: "Brownie Bites", description: "Per dozen", price: 24 },
      { name: "Sugar Cookies", description: "Per dozen", price: 30 },
      { name: "Rice Krispie Treats", description: "Per dozen", price: 24 },
    ],
  },
];

export default function DessertsMenuPage() {
  const images = useQuery(api.gallery.list, { category: "desserts" });

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-CA", {
      style: "currency",
      currency: "CAD",
    }).format(price);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 gradient-luxury" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-rose/10 rounded-full blur-3xl animate-pulse-soft animation-delay-500" />

        {/* Floating treats decoration */}
        <div className="absolute top-20 left-[15%] text-gold/20 animate-float">
          <Cookie className="h-12 w-12" />
        </div>
        <div className="absolute bottom-20 right-[20%] text-rose/20 animate-float animation-delay-300">
          <Cake className="h-10 w-10" />
        </div>
        <div className="absolute top-1/3 right-[10%] text-gold/15 animate-float animation-delay-700">
          <Cherry className="h-8 w-8" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 glass border border-gold/20 mb-6 animate-fade-in-down">
              <Cookie className="h-4 w-4 text-gold" />
              <span className="text-sm font-medium text-brown">Sweet Treats</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-brown mb-6 animate-fade-in-up">
              Desserts <span className="text-rose">Menu</span>
            </h1>

            <p className="text-lg md:text-xl text-brown-light max-w-2xl mx-auto mb-10 animate-fade-in-up animation-delay-100">
              From delicate macarons to decadent brownies, our dessert menu
              offers a variety of handcrafted treats perfect for any occasion.
              All items are freshly made to order with love.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-200">
              <Button
                asChild
                size="lg"
                className="bg-rose hover:bg-rose-dark text-white shadow-elegant hover:shadow-elegant-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                <Link href="/contact">
                  Place an Order
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300"
              >
                <Link href="/desserts/packages">
                  <Gift className="mr-2 h-4 w-4" />
                  View Packages
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block text-gold font-medium mb-4 tracking-wider uppercase text-sm">
              Our Creations
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-brown mb-4">
              Sweet <span className="text-rose">Inspirations</span>
            </h2>
            <p className="text-brown-light max-w-2xl mx-auto">
              Browse our gallery of delicious desserts and sweet treats
            </p>
          </div>

          {images === undefined ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-2xl bg-gradient-to-br from-cream to-rose-light/30 animate-pulse-soft flex items-center justify-center border border-cream"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <Cookie className="h-12 w-12 text-rose/30" />
                </div>
              ))}
            </div>
          ) : (
            <ImageGallery
              images={images.map((img) => ({
                _id: img._id,
                url: img.url,
                altText: img.altText,
              }))}
              columns={3}
            />
          )}
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-24 gradient-rose-cream relative overflow-hidden">
        <div className="absolute top-20 right-10 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block text-gold font-medium mb-4 tracking-wider uppercase text-sm">
              Handcrafted with Love
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-brown mb-4">
              Our <span className="text-rose">Menu</span>
            </h2>
            <p className="text-brown-light max-w-2xl mx-auto">
              Each item is made fresh to order using premium ingredients
            </p>
          </div>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            {defaultMenuItems.map((category, categoryIndex) => {
              const Icon = category.icon;
              return (
                <div
                  key={category.category}
                  className="bg-white rounded-3xl shadow-elegant hover:shadow-elegant-lg transition-all duration-500 overflow-hidden group animate-fade-in-up"
                  style={{ animationDelay: `${categoryIndex * 100}ms` }}
                >
                  {/* Card Header */}
                  <div className="p-6 pb-4 border-b border-cream">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-2xl bg-gradient-to-br from-rose/10 to-gold/10 group-hover:from-rose/20 group-hover:to-gold/20 transition-all duration-300">
                        <Icon className="h-6 w-6 text-rose" />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl text-brown">
                          {category.category}
                        </h3>
                        <p className="text-sm text-brown-light">
                          {category.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Items */}
                  <div className="p-6 pt-4 space-y-4">
                    {category.items.map((item, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center py-3 border-b border-cream/50 last:border-0 group/item hover:bg-cream/30 -mx-2 px-2 rounded-lg transition-colors duration-200"
                      >
                        <div>
                          <h4 className="font-medium text-brown group-hover/item:text-rose transition-colors">
                            {item.name}
                          </h4>
                          <p className="text-sm text-brown-light">
                            {item.description}
                          </p>
                        </div>
                        <span className="text-lg font-serif text-gold whitespace-nowrap ml-4">
                          {formatPrice(item.price)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Note */}
          <div className="max-w-2xl mx-auto mt-12 text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/80 glass border border-gold/20">
              <Sparkles className="h-4 w-4 text-gold" />
              <span className="text-sm text-brown-light">
                All prices in CAD. Custom flavours and designs available upon request.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-dark-elegant text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border border-gold rounded-full" />
          <div className="absolute bottom-10 right-10 w-60 h-60 border border-gold rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-rose rounded-full" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-gold text-sm font-medium mb-6">
              <Gift className="h-4 w-4" />
              Special Event Packages
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
              Planning an <span className="text-gold">Event?</span>
            </h2>

            <p className="text-lg text-cream/80 max-w-2xl mx-auto mb-10">
              Check out our dessert packages for special event pricing and custom
              dessert table setups. Perfect for weddings, birthdays, corporate
              events, and more.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-rose hover:bg-rose-dark text-white shadow-elegant-lg hover:shadow-gold transition-all duration-300 hover:-translate-y-1"
              >
                <Link href="/desserts/packages">
                  View Packages
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 transition-all duration-300"
              >
                <Link href="/contact">
                  <Heart className="mr-2 h-4 w-4" />
                  Get a Quote
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
