"use client";

export const dynamic = "force-dynamic";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { Id } from "../../../../convex/_generated/dataModel";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2, Upload, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";

const categories = [
  { value: "wedding", label: "Wedding Cakes" },
  { value: "celebration", label: "Celebration Cakes" },
  { value: "desserts", label: "Desserts" },
];

export default function AdminGalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("wedding");
  const images = useQuery(api.gallery.list, { category: selectedCategory });
  const createImage = useMutation(api.gallery.create);
  const deleteImage = useMutation(api.gallery.remove);
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);

  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setUploading(true);
    const currentCount = images?.length || 0;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        const uploadUrl = await generateUploadUrl();
        const response = await fetch(uploadUrl, {
          method: "POST",
          headers: { "Content-Type": file.type },
          body: file,
        });
        const { storageId } = await response.json();

        // Get the URL (we'll use a placeholder for now since we need the actual URL)
        await createImage({
          category: selectedCategory,
          storageId,
          url: storageId, // Will be replaced with actual URL after Convex processes it
          altText: file.name.replace(/\.[^/.]+$/, ""),
          sortOrder: currentCount + i,
        });
      } catch (error) {
        toast.error(`Failed to upload ${file.name}`);
      }
    }

    setUploading(false);
    toast.success("Images uploaded successfully");
  };

  const handleDelete = async (id: Id<"galleryImages">) => {
    if (!confirm("Are you sure you want to delete this image?")) return;
    try {
      await deleteImage({ id });
      toast.success("Image deleted");
    } catch (error) {
      toast.error("Failed to delete image");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-serif text-brown">Gallery</h1>
        <div className="flex items-center gap-4">
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleUpload}
            className="hidden"
            id="gallery-upload"
          />
          <label htmlFor="gallery-upload">
            <Button
              asChild
              className="bg-rose hover:bg-rose-dark text-white cursor-pointer"
            >
              <span>
                <Upload className="mr-2 h-4 w-4" />
                {uploading ? "Uploading..." : "Upload Images"}
              </span>
            </Button>
          </label>
        </div>
      </div>

      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="mb-6">
          {categories.map((cat) => (
            <TabsTrigger key={cat.value} value={cat.value}>
              {cat.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((cat) => (
          <TabsContent key={cat.value} value={cat.value}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-medium">
                  {cat.label} Gallery
                </CardTitle>
              </CardHeader>
              <CardContent>
                {images === undefined ? (
                  <p className="text-center py-8 text-brown-light">Loading...</p>
                ) : images.length === 0 ? (
                  <div className="text-center py-12">
                    <ImageIcon className="h-12 w-12 text-rose/30 mx-auto mb-4" />
                    <p className="text-brown-light mb-4">
                      No images in this gallery yet
                    </p>
                    <label htmlFor="gallery-upload">
                      <Button
                        asChild
                        variant="outline"
                        className="cursor-pointer"
                      >
                        <span>
                          <Plus className="mr-2 h-4 w-4" />
                          Add Images
                        </span>
                      </Button>
                    </label>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {images.map((image) => (
                      <div
                        key={image._id}
                        className="group relative aspect-square rounded-lg overflow-hidden bg-cream"
                      >
                        {image.url.startsWith("http") ? (
                          <Image
                            src={image.url}
                            alt={image.altText || "Gallery image"}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 50vw, 25vw"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ImageIcon className="h-8 w-8 text-rose/30" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Button
                            variant="destructive"
                            size="icon"
                            onClick={() => handleDelete(image._id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
