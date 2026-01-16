"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, X, Cake, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

interface GalleryImage {
  _id: string;
  url: string;
  altText?: string;
}

interface ImageGalleryProps {
  images: GalleryImage[];
  columns?: 2 | 3 | 4;
}

export function ImageGallery({ images, columns = 3 }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const goToPrevious = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(
        selectedIndex === 0 ? images.length - 1 : selectedIndex - 1
      );
    }
  };

  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(
        selectedIndex === images.length - 1 ? 0 : selectedIndex + 1
      );
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;

      switch (e.key) {
        case "ArrowLeft":
          goToPrevious();
          break;
        case "ArrowRight":
          goToNext();
          break;
        case "Escape":
          closeLightbox();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  const handleImageLoad = (index: number) => {
    setLoadedImages((prev) => new Set([...prev, index]));
  };

  const colsClass = {
    2: "columns-1 sm:columns-2",
    3: "columns-1 sm:columns-2 lg:columns-3",
    4: "columns-1 sm:columns-2 lg:columns-3 xl:columns-4",
  };

  // Empty state with elegant placeholders
  if (images.length === 0) {
    return (
      <div className={cn("grid gap-4", colsClass[columns].replace("columns", "grid-cols"))}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="aspect-square rounded-2xl bg-gradient-to-br from-cream to-rose-light/30 flex items-center justify-center border border-cream animate-pulse-soft"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <Cake className="h-12 w-12 text-rose/30" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      {/* Masonry Gallery Grid */}
      <div className={cn(colsClass[columns], "gap-4 space-y-4")}>
        {images.map((image, index) => (
          <button
            key={image._id}
            onClick={() => openLightbox(index)}
            className={cn(
              "group relative w-full break-inside-avoid mb-4 rounded-2xl overflow-hidden bg-cream",
              "focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2",
              "transition-all duration-500 hover-lift",
              !loadedImages.has(index) && "animate-pulse"
            )}
            style={{
              opacity: loadedImages.has(index) ? 1 : 0,
              animation: `fade-in-up 0.6s ease-out ${index * 50}ms forwards`,
            }}
          >
            <div className="relative aspect-square sm:aspect-auto">
              <Image
                src={image.url}
                alt={image.altText || `Gallery image ${index + 1}`}
                width={500}
                height={600}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                onLoad={() => handleImageLoad(index)}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-brown/60 via-brown/0 to-brown/0 opacity-0 group-hover:opacity-100 transition-all duration-500" />

            {/* Zoom Icon */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
              <div className="p-3 rounded-full bg-white/90 shadow-elegant transform scale-75 group-hover:scale-100 transition-transform duration-300">
                <ZoomIn className="h-6 w-6 text-brown" />
              </div>
            </div>

            {/* Gold border on hover */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold/50 rounded-2xl transition-all duration-300 pointer-events-none" />
          </button>
        ))}
      </div>

      {/* Elegant Lightbox */}
      <Dialog open={selectedIndex !== null} onOpenChange={closeLightbox}>
        <DialogContent className="max-w-6xl h-[90vh] bg-brown/98 border-none p-0 overflow-hidden">
          {/* Glass backdrop effect */}
          <div className="absolute inset-0 backdrop-blur-sm" />

          <div className="relative w-full h-full flex items-center justify-center p-4">
            {selectedIndex !== null && images[selectedIndex] && (
              <>
                {/* Main Image */}
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src={images[selectedIndex].url}
                    alt={
                      images[selectedIndex].altText ||
                      `Gallery image ${selectedIndex + 1}`
                    }
                    fill
                    className="object-contain animate-scale-in"
                    sizes="100vw"
                    priority
                  />
                </div>

                {/* Navigation Buttons */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={goToPrevious}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10 h-14 w-14 rounded-full border border-white/20 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-gold/50"
                >
                  <ChevronLeft className="h-8 w-8" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={goToNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10 h-14 w-14 rounded-full border border-white/20 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-gold/50"
                >
                  <ChevronRight className="h-8 w-8" />
                </Button>

                {/* Close Button */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 text-white hover:bg-white/10 h-12 w-12 rounded-full border border-white/20 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-rose/50"
                >
                  <X className="h-6 w-6" />
                </Button>

                {/* Image Counter */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4">
                  <div className="px-6 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                    <span className="text-white font-medium">
                      {selectedIndex + 1}
                    </span>
                    <span className="text-white/50 mx-2">/</span>
                    <span className="text-white/70">{images.length}</span>
                  </div>
                </div>

                {/* Thumbnail strip */}
                <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2 max-w-xl overflow-x-auto p-2 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
                  {images.slice(Math.max(0, selectedIndex - 3), Math.min(images.length, selectedIndex + 4)).map((img, i) => {
                    const actualIndex = Math.max(0, selectedIndex - 3) + i;
                    return (
                      <button
                        key={img._id}
                        onClick={() => setSelectedIndex(actualIndex)}
                        className={cn(
                          "relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 transition-all duration-200",
                          actualIndex === selectedIndex
                            ? "ring-2 ring-gold scale-110"
                            : "opacity-50 hover:opacity-100"
                        )}
                      >
                        <Image
                          src={img.url}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
