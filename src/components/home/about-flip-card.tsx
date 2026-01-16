"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Camera, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AboutFlipCard() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="relative">
      {/* Desktop View - Static Image (no flip) */}
      <div className="hidden lg:block relative">
        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-elegant-lg">
          <Image
            src="/images/home/about-us.jpg"
            alt="SK Confectionery - Sahajbir Kaur"
            fill
            className="object-cover"
            sizes="50vw"
          />
          {/* Gold frame accent */}
          <div className="absolute inset-4 border-2 border-gold/30 rounded-2xl pointer-events-none" />
        </div>

        {/* Floating badge */}
        <div className="absolute bottom-8 -right-8 bg-white rounded-2xl p-6 shadow-elegant-lg border border-cream z-20">
          <div className="text-center">
            <span className="block text-4xl font-serif text-gold">5+</span>
            <span className="text-sm text-brown-light">Years of Sweet Creations</span>
          </div>
        </div>

        {/* Decorative dots */}
        <div className="absolute -top-4 -left-4 w-24 h-24 grid grid-cols-3 gap-2 opacity-30">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-gold" />
          ))}
        </div>
      </div>

      {/* Mobile View - Flip Card with full About content on back */}
      <div className="lg:hidden relative perspective-1000">
        {/* Card Container */}
        <div
          className={`relative w-full aspect-[3/4] transition-transform duration-700 transform-style-3d ${
            isFlipped ? "rotate-y-180" : ""
          }`}
        >
          {/* Front Side - Image */}
          <div
            className="absolute inset-0 backface-hidden rounded-3xl overflow-hidden shadow-elegant-lg cursor-pointer"
            onClick={() => setIsFlipped(true)}
          >
            <Image
              src="/images/home/about-us.jpg"
              alt="SK Confectionery - Sahajbir Kaur"
              fill
              className="object-cover"
              sizes="100vw"
            />
            {/* Gold frame accent */}
            <div className="absolute inset-3 border-2 border-gold/30 rounded-2xl pointer-events-none" />

            {/* Tap hint overlay at bottom */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brown/60 to-transparent p-4 text-center">
              <span className="text-white/90 text-sm">Tap to read my story</span>
            </div>
          </div>

          {/* Back Side - Full About Content */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl overflow-hidden shadow-elegant-lg bg-gradient-to-br from-cream via-white to-rose/10 p-5 flex flex-col">
            {/* Scrollable content area */}
            <div className="flex-1 overflow-y-auto space-y-4">
              {/* Header */}
              <div className="text-center">
                <span className="inline-block text-gold font-medium mb-2 tracking-wider uppercase text-xs">
                  About Us
                </span>
                <h3 className="text-2xl font-serif text-brown">
                  Meet <span className="text-rose">Sahajbir Kaur</span>
                </h3>
              </div>

              {/* Content */}
              <div className="space-y-3 text-sm text-brown-light leading-relaxed">
                <p>
                  Welcome to SK Confectionery! I&apos;m <strong className="text-brown">Sahajbir Kaur</strong>,
                  the heart and soul behind every creation here.
                </p>
                <p>
                  My love for baking began in my grandmother&apos;s kitchen, where the aroma
                  of fresh-baked treats filled the air and every recipe held a story.
                </p>
                <p>
                  After years of creating cakes for family and friends, I turned my passion
                  into SK Confectionery in 2019. What started as a small home bakery has
                  grown into a beloved destination for custom cakes in Brampton.
                </p>
              </div>

              {/* Quote */}
              <blockquote className="relative pl-4 border-l-3 border-gold italic text-brown-light text-sm">
                <span className="text-gold text-2xl absolute -top-2 -left-1">&ldquo;</span>
                Every cake I create is made with love, attention to detail, and the finest ingredients.
              </blockquote>

              {/* Years badge inline */}
              <div className="flex items-center justify-center gap-2 py-2">
                <span className="text-3xl font-serif text-gold">5+</span>
                <span className="text-xs text-brown-light">Years of<br/>Sweet Creations</span>
              </div>
            </div>

            {/* Fixed bottom buttons */}
            <div className="pt-3 space-y-2 flex-shrink-0">
              <Button
                asChild
                size="sm"
                className="w-full bg-rose hover:bg-rose-dark text-white text-sm"
              >
                <Link href="/about-us">
                  Learn Our Full Story
                  <ArrowRight className="ml-2 h-3 w-3" />
                </Link>
              </Button>

              <button
                onClick={() => setIsFlipped(false)}
                className="w-full flex items-center justify-center gap-2 text-brown-light hover:text-rose transition-colors text-sm py-2"
              >
                <Camera className="h-4 w-4" />
                See My Photo
              </button>
            </div>
          </div>
        </div>

        {/* Read My Story Sticker - Only when not flipped */}
        {!isFlipped && (
          <button
            onClick={() => setIsFlipped(true)}
            className="absolute -top-3 -right-3 z-10 bg-rose text-white px-4 py-2 rounded-full shadow-lg transform rotate-12 hover:rotate-6 hover:scale-110 transition-all duration-300 font-medium text-sm flex items-center gap-2 animate-attention-bounce"
          >
            Read My Story
          </button>
        )}

        {/* Floating badge - Only when not flipped */}
        {!isFlipped && (
          <div className="absolute -bottom-4 -right-4 bg-white rounded-xl p-4 shadow-elegant-lg border border-cream z-20">
            <div className="text-center">
              <span className="block text-2xl font-serif text-gold">5+</span>
              <span className="text-xs text-brown-light">Years</span>
            </div>
          </div>
        )}

        {/* Decorative dots - Only when not flipped */}
        {!isFlipped && (
          <div className="absolute -top-3 -left-3 w-16 h-16 grid grid-cols-3 gap-1 opacity-30">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-gold" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
