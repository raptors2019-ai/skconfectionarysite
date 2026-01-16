"use client";

export const dynamic = "force-dynamic";

import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { Id } from "../../../../convex/_generated/dataModel";
import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus, ShoppingBag, ArrowLeft, Cake } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { toast } from "sonner";

interface ProductPageProps {
  params: Promise<{ productId: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { productId } = use(params);
  const product = useQuery(api.products.get, {
    id: productId as Id<"products">,
  });

  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const addItem = useCartStore((state) => state.addItem);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-CA", {
      style: "currency",
      currency: "CAD",
    }).format(price);

  const getCurrentPrice = () => {
    if (selectedVariant && product?.variants) {
      const variant = product.variants.find((v) => v.name === selectedVariant);
      return variant?.price ?? product.price;
    }
    return product?.price ?? 0;
  };

  const handleAddToCart = () => {
    if (!product) return;

    addItem({
      productId: product._id,
      name: product.name,
      price: getCurrentPrice(),
      quantity,
      variant: selectedVariant,
      image: product.images[0],
    });

    toast.success(`${product.name} added to cart`);
  };

  if (product === undefined) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="animate-pulse">
          <Cake className="h-16 w-16 text-rose/30" />
        </div>
      </div>
    );
  }

  if (product === null) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <Cake className="h-16 w-16 text-rose/30 mx-auto mb-4" />
          <h1 className="text-2xl font-serif text-brown mb-2">
            Product Not Found
          </h1>
          <p className="text-brown-light mb-6">
            This product may no longer be available.
          </p>
          <Button
            asChild
            className="bg-rose hover:bg-rose-dark text-white"
          >
            <Link href="/shop">Back to Shop</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        {/* Back Link */}
        <Link
          href="/shop"
          className="inline-flex items-center text-brown-light hover:text-rose mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Shop
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square relative rounded-xl overflow-hidden bg-cream">
              {product.images[selectedImageIndex] ? (
                <Image
                  src={product.images[selectedImageIndex]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Cake className="h-24 w-24 text-rose/30" />
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-colors ${
                      selectedImageIndex === index
                        ? "border-rose"
                        : "border-transparent"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            {product.category && (
              <Badge className="bg-rose/10 text-rose mb-4">
                {product.category}
              </Badge>
            )}

            <h1 className="text-3xl md:text-4xl font-serif text-brown mb-4">
              {product.name}
            </h1>

            <div className="text-3xl font-serif text-rose mb-6">
              {formatPrice(getCurrentPrice())}
            </div>

            {product.description && (
              <p className="text-brown-light mb-8">{product.description}</p>
            )}

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-brown mb-2">
                  Options
                </label>
                <Select onValueChange={setSelectedVariant}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent>
                    {product.variants.map((variant) => (
                      <SelectItem key={variant.name} value={variant.name}>
                        {variant.name} - {formatPrice(variant.price)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-brown mb-2">
                Quantity
              </label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-lg font-medium text-brown w-12 text-center">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Add to Cart */}
            <Button
              onClick={handleAddToCart}
              size="lg"
              className="w-full bg-rose hover:bg-rose-dark text-white"
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              Add to Cart - {formatPrice(getCurrentPrice() * quantity)}
            </Button>

            {/* Additional Info */}
            <Card className="mt-8 border-cream">
              <CardContent className="p-6 space-y-4 text-sm text-brown-light">
                <p>
                  <strong className="text-brown">Pickup:</strong> Available at
                  our Brampton location
                </p>
                <p>
                  <strong className="text-brown">Delivery:</strong> Local
                  delivery available (additional fee)
                </p>
                <p>
                  <strong className="text-brown">Questions?</strong>{" "}
                  <Link href="/contact" className="text-rose hover:underline">
                    Contact us
                  </Link>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
