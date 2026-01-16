"use client";

export const dynamic = "force-dynamic";

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Cake, ArrowRight } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";

// Shop categories with images
const categories = [
  {
    name: "Cream Cakes",
    image: "/images/celebration-cakes/celebration-01.jpg",
    href: "/shop?category=cream-cakes",
  },
  {
    name: "Vintage",
    image: "/images/celebration-cakes/celebration-05.jpg",
    href: "/shop?category=vintage",
  },
  {
    name: "Floral",
    image: "/images/celebration-cakes/celebration-09.jpg",
    href: "/shop?category=floral",
  },
  {
    name: "Baby Shower",
    image: "/images/celebration-cakes/celebration-03.jpg",
    href: "/shop?category=baby-shower",
  },
  {
    name: "Themed Cakes",
    image: "/images/celebration-cakes/celebration-07.jpg",
    href: "/shop?category=themed",
  },
  {
    name: "Graduation",
    image: "/images/celebration-cakes/celebration-10.jpg",
    href: "/shop?category=graduation",
  },
  {
    name: "Modern",
    image: "/images/celebration-cakes/celebration-15.jpg",
    href: "/shop?category=modern",
  },
  {
    name: "Desserts",
    image: "/images/home/desserts-preview.jpg",
    href: "/shop?category=desserts",
  },
];

export default function ShopPage() {
  const products = useQuery(api.products.listAvailable, {});
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (product: NonNullable<typeof products>[0]) => {
    addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0],
    });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-16 bg-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-serif text-brown mb-6">
              Shop <span className="text-rose">Online</span>
            </h1>
            <p className="text-lg text-brown-light mb-4">
              Browse our selection of ready-to-order cakes and treats. Perfect
              for birthdays, celebrations, or just because!
            </p>
            <p className="text-sm text-brown-light">
              For custom orders, please{" "}
              <Link href="/contact" className="text-rose hover:underline">
                contact us
              </Link>{" "}
              to discuss your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="group relative aspect-square rounded-xl overflow-hidden shadow-elegant hover:shadow-elegant-lg transition-all duration-300"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown/80 via-brown/20 to-transparent" />
                <div className="absolute inset-0 flex items-end justify-center pb-4">
                  <span className="text-white font-medium text-sm md:text-base text-center px-2">
                    {category.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-cream/50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-serif text-brown mb-8 text-center">
            Featured Products
          </h2>

          {products === undefined ? (
            // Loading state
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {Array.from({ length: 4 }).map((_, i) => (
                <Card key={i} className="border-cream overflow-hidden">
                  <div className="aspect-square bg-cream animate-pulse flex items-center justify-center">
                    <Cake className="h-12 w-12 text-rose/30" />
                  </div>
                  <CardContent className="p-4">
                    <div className="h-4 bg-cream rounded w-3/4 mb-2 animate-pulse" />
                    <div className="h-4 bg-cream rounded w-1/2 animate-pulse" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : products.length === 0 ? (
            // Empty state - show placeholder products
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
                {/* Placeholder products when database is empty */}
                <Card className="border-cream overflow-hidden group">
                  <div className="aspect-square relative bg-cream">
                    <Image
                      src="/images/celebration-cakes/celebration-01.jpg"
                      alt="New Years Cake"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                    <Badge className="absolute top-3 left-3 bg-rose">
                      PREORDER NOW
                    </Badge>
                  </div>
                  <CardContent className="p-4 text-center">
                    <h3 className="font-medium text-brown text-sm">
                      New Years Cake
                    </h3>
                    <p className="text-lg font-serif text-rose mt-1">$60.00</p>
                    <Button
                      size="sm"
                      className="w-full mt-3 bg-brown hover:bg-brown-light text-white text-xs"
                    >
                      Buy Now
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-cream overflow-hidden group">
                  <div className="aspect-square relative bg-cream">
                    <Image
                      src="/images/celebration-cakes/celebration-09.jpg"
                      alt="Dubai Kunafa Cake"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                  </div>
                  <CardContent className="p-4 text-center">
                    <h3 className="font-medium text-brown text-sm">
                      Dubai Kunafa Cake
                    </h3>
                    <p className="text-lg font-serif text-rose mt-1">$60.00</p>
                    <Button
                      size="sm"
                      className="w-full mt-3 bg-brown hover:bg-brown-light text-white text-xs"
                    >
                      Buy Now
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="text-center">
                <p className="text-brown-light mb-4">
                  More products coming soon! For custom orders:
                </p>
                <Button
                  asChild
                  className="bg-rose hover:bg-rose-dark text-white"
                >
                  <Link href="/contact">
                    Contact Us for Custom Orders
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {products.map((product) => (
                <Card
                  key={product._id}
                  className="border-cream overflow-hidden group"
                >
                  <Link href={`/shop/${product._id}`}>
                    <div className="aspect-square relative bg-cream">
                      {product.images[0] ? (
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 640px) 50vw, 25vw"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Cake className="h-12 w-12 text-rose/30" />
                        </div>
                      )}
                      {product.category && (
                        <Badge className="absolute top-3 left-3 bg-rose/90">
                          {product.category}
                        </Badge>
                      )}
                    </div>
                  </Link>
                  <CardContent className="p-4 text-center">
                    <Link href={`/shop/${product._id}`}>
                      <h3 className="font-medium text-brown text-sm group-hover:text-rose transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-lg font-serif text-rose mt-1">
                      {formatPrice(product.price)}
                    </p>
                    <Button
                      size="sm"
                      onClick={() => handleAddToCart(product)}
                      className="w-full mt-3 bg-brown hover:bg-brown-light text-white text-xs"
                    >
                      Buy Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-serif text-brown mb-6 text-center">
              Shopping Information
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-cream rounded-xl p-6">
                <h3 className="font-medium text-brown mb-2">Pickup</h3>
                <p className="text-sm text-brown-light">
                  All online orders are available for pickup at our Brampton
                  location. We&apos;ll email you when your order is ready.
                </p>
              </div>
              <div className="bg-cream rounded-xl p-6">
                <h3 className="font-medium text-brown mb-2">Local Delivery</h3>
                <p className="text-sm text-brown-light">
                  Delivery available within the Greater Toronto Area. Fees vary
                  by location.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
