"use client";

export const dynamic = "force-dynamic";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Upload,
  Instagram,
  MessageCircle,
  Sparkles,
  Heart,
} from "lucide-react";
import { TikTokIcon } from "@/components/icons/tiktok";

const inquirySchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  eventDate: z.string().min(1, "Please select an event date"),
  serviceType: z.string().min(1, "Please select a service"),
  heardFrom: z.string().min(1, "Please tell us how you heard about us"),
  message: z.string().min(10, "Please provide more details about your order"),
  newsletterOptIn: z.boolean(),
  termsAgreed: z.literal(true, { message: "You must agree to the terms" }),
});

type InquiryFormData = z.infer<typeof inquirySchema>;

const serviceOptions = [
  "Wedding Cake",
  "Celebration Cake",
  "Dessert Table",
  "Cupcakes",
  "Macarons",
  "Other",
];

const heardFromOptions = [
  "Instagram",
  "TikTok",
  "Google",
  "Word of Mouth",
  "Other",
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileUploading, setFileUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{
    name: string;
    storageId: string;
  } | null>(null);

  const createInquiry = useMutation(api.inquiries.create);
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      newsletterOptIn: false,
    },
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 15 * 1024 * 1024) {
      toast.error("File size must be less than 15MB");
      return;
    }

    setFileUploading(true);
    try {
      const uploadUrl = await generateUploadUrl();
      const response = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      });
      const { storageId } = await response.json();
      setUploadedFile({ name: file.name, storageId });
      toast.success("File uploaded successfully");
    } catch {
      toast.error("Failed to upload file");
    } finally {
      setFileUploading(false);
    }
  };

  const onSubmit = async (data: InquiryFormData) => {
    setIsSubmitting(true);
    try {
      await createInquiry({
        fullName: data.fullName,
        email: data.email,
        phone: data.phone || undefined,
        eventDate: data.eventDate,
        serviceType: data.serviceType,
        heardFrom: data.heardFrom,
        message: data.message,
        fileStorageId: uploadedFile?.storageId,
        newsletterOptIn: data.newsletterOptIn,
      });
      toast.success("Inquiry submitted successfully! We'll be in touch soon.");
      reset();
      setUploadedFile(null);
    } catch {
      toast.error("Failed to submit inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
              <span className="text-sm font-medium text-brown">Let&apos;s Create Together</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-brown mb-6 animate-fade-in-up">
              Get in <span className="text-rose">Touch</span>
            </h1>

            <p className="text-lg md:text-xl text-brown-light max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
              Ready to order a custom cake or have questions? Fill out our inquiry
              form below, and we&apos;ll get back to you within 24-48 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-gradient-to-br from-cream to-white rounded-3xl p-8 shadow-elegant border border-cream/50">
                <h2 className="text-xl font-serif text-brown mb-6 flex items-center gap-2">
                  <Heart className="h-5 w-5 text-rose" />
                  Contact Information
                </h2>

                <div className="space-y-5">
                  <a
                    href="tel:4162622661"
                    className="group flex items-center gap-4 p-3 rounded-xl transition-all duration-300 hover:bg-rose/5"
                  >
                    <div className="p-3 rounded-xl bg-rose/10 group-hover:bg-rose/20 transition-colors">
                      <Phone className="h-5 w-5 text-rose" />
                    </div>
                    <div>
                      <p className="text-xs text-brown-light mb-0.5">Phone</p>
                      <p className="font-medium text-brown group-hover:text-rose transition-colors">(416) 262-2661</p>
                    </div>
                  </a>

                  <a
                    href="mailto:info@skconfectionery.ca"
                    className="group flex items-center gap-4 p-3 rounded-xl transition-all duration-300 hover:bg-rose/5"
                  >
                    <div className="p-3 rounded-xl bg-rose/10 group-hover:bg-rose/20 transition-colors">
                      <Mail className="h-5 w-5 text-rose" />
                    </div>
                    <div>
                      <p className="text-xs text-brown-light mb-0.5">Email</p>
                      <p className="font-medium text-brown group-hover:text-rose transition-colors">info@skconfectionery.ca</p>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/14162622661"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 p-3 rounded-xl transition-all duration-300 hover:bg-rose/5"
                  >
                    <div className="p-3 rounded-xl bg-rose/10 group-hover:bg-rose/20 transition-colors">
                      <MessageCircle className="h-5 w-5 text-rose" />
                    </div>
                    <div>
                      <p className="text-xs text-brown-light mb-0.5">WhatsApp</p>
                      <p className="font-medium text-brown group-hover:text-rose transition-colors">(416) 262-2661</p>
                    </div>
                  </a>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=2120+North+Park+Dr+Unit+13+Brampton+Ontario"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4 p-3 rounded-xl transition-all duration-300 hover:bg-rose/5"
                  >
                    <div className="p-3 rounded-xl bg-rose/10 group-hover:bg-rose/20 transition-colors">
                      <MapPin className="h-5 w-5 text-rose" />
                    </div>
                    <div>
                      <p className="text-xs text-brown-light mb-0.5">Address</p>
                      <p className="font-medium text-brown group-hover:text-rose transition-colors">
                        2120 North Park Dr. Unit #13
                        <br />
                        Brampton, Ontario
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="bg-gradient-to-br from-cream to-white rounded-3xl p-8 shadow-elegant border border-cream/50">
                <div className="flex items-center gap-2 mb-6">
                  <Clock className="h-5 w-5 text-gold" />
                  <h3 className="font-serif text-lg text-brown">Business Hours</h3>
                </div>
                <div className="space-y-3 text-sm">
                  {[
                    { day: "Tue - Wed", hours: "12pm - 7pm" },
                    { day: "Thu - Fri", hours: "12pm - 8pm" },
                    { day: "Saturday", hours: "11am - 7pm" },
                    { day: "Sunday", hours: "11am - 5pm" },
                    { day: "Monday", hours: "Closed" },
                  ].map((item) => (
                    <div
                      key={item.day}
                      className="flex justify-between items-center py-2 border-b border-cream/50 last:border-0"
                    >
                      <span className="text-brown-light">{item.day}</span>
                      <span className={item.hours === "Closed" ? "text-rose font-medium" : "text-brown font-medium"}>
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-cream to-white rounded-3xl p-8 shadow-elegant border border-cream/50">
                <h3 className="font-serif text-lg text-brown mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  <a
                    href="https://instagram.com/skconfectionery"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-rose/10 hover:bg-rose hover:text-white text-rose transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href="http://tiktok.com/@skconfectionery"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-rose/10 hover:bg-rose hover:text-white text-rose transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant"
                  >
                    <TikTokIcon className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-elegant-lg border border-cream/50">
                <div className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-serif text-brown mb-2">
                    Order Inquiry Form
                  </h2>
                  <p className="text-brown-light text-sm">Fields marked with <span className="text-rose">*</span> are required</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="fullName" className="text-brown font-medium">
                        Full Name <span className="text-rose">*</span>
                      </Label>
                      <Input
                        id="fullName"
                        {...register("fullName")}
                        placeholder="Your name"
                        className={`h-12 rounded-xl border-cream bg-cream/30 focus:border-gold focus:ring-gold/20 transition-all ${errors.fullName ? "border-red-500" : ""}`}
                      />
                      {errors.fullName && (
                        <p className="text-red-500 text-xs">{errors.fullName.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-brown font-medium">
                        Email <span className="text-rose">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        {...register("email")}
                        placeholder="your@email.com"
                        className={`h-12 rounded-xl border-cream bg-cream/30 focus:border-gold focus:ring-gold/20 transition-all ${errors.email ? "border-red-500" : ""}`}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-xs">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-brown font-medium">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        {...register("phone")}
                        placeholder="(xxx) xxx-xxxx"
                        className="h-12 rounded-xl border-cream bg-cream/30 focus:border-gold focus:ring-gold/20 transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="eventDate" className="text-brown font-medium">
                        Event Date <span className="text-rose">*</span>
                      </Label>
                      <Input
                        id="eventDate"
                        type="date"
                        {...register("eventDate")}
                        className={`h-12 rounded-xl border-cream bg-cream/30 focus:border-gold focus:ring-gold/20 transition-all ${errors.eventDate ? "border-red-500" : ""}`}
                      />
                      {errors.eventDate && (
                        <p className="text-red-500 text-xs">{errors.eventDate.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-brown font-medium">
                        Service Type <span className="text-rose">*</span>
                      </Label>
                      <Select
                        onValueChange={(value) =>
                          setValue("serviceType", value, { shouldValidate: true })
                        }
                      >
                        <SelectTrigger className={`h-12 rounded-xl border-cream bg-cream/30 focus:ring-gold/20 ${errors.serviceType ? "border-red-500" : ""}`}>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          {serviceOptions.map((option) => (
                            <SelectItem key={option} value={option} className="rounded-lg">
                              {option}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.serviceType && (
                        <p className="text-red-500 text-xs">{errors.serviceType.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label className="text-brown font-medium">
                        How did you hear about us? <span className="text-rose">*</span>
                      </Label>
                      <Select
                        onValueChange={(value) =>
                          setValue("heardFrom", value, { shouldValidate: true })
                        }
                      >
                        <SelectTrigger className={`h-12 rounded-xl border-cream bg-cream/30 focus:ring-gold/20 ${errors.heardFrom ? "border-red-500" : ""}`}>
                          <SelectValue placeholder="Select an option" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          {heardFromOptions.map((option) => (
                            <SelectItem key={option} value={option} className="rounded-lg">
                              {option}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.heardFrom && (
                        <p className="text-red-500 text-xs">{errors.heardFrom.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-brown font-medium">
                      Message / Order Details <span className="text-rose">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      {...register("message")}
                      placeholder="Tell us about your order: size, design, flavors, colors, theme, etc."
                      rows={5}
                      className={`rounded-xl border-cream bg-cream/30 focus:border-gold focus:ring-gold/20 transition-all resize-none ${errors.message ? "border-red-500" : ""}`}
                    />
                    {errors.message && (
                      <p className="text-red-500 text-xs">{errors.message.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-brown font-medium">Attach Inspiration Images (Optional)</Label>
                    <p className="text-xs text-brown-light">Max file size: 15MB</p>
                    <div className="border-2 border-dashed border-cream rounded-xl p-6 text-center hover:border-gold/50 transition-colors bg-cream/20">
                      <input
                        type="file"
                        id="file-upload"
                        className="hidden"
                        accept="image/*,.pdf"
                        onChange={handleFileUpload}
                      />
                      <label
                        htmlFor="file-upload"
                        className="cursor-pointer flex flex-col items-center gap-3"
                      >
                        <div className="p-3 rounded-full bg-rose/10">
                          <Upload className="h-6 w-6 text-rose" />
                        </div>
                        {uploadedFile ? (
                          <span className="text-sm text-brown font-medium">{uploadedFile.name}</span>
                        ) : fileUploading ? (
                          <span className="text-sm text-brown-light">Uploading...</span>
                        ) : (
                          <span className="text-sm text-brown-light">Click to upload or drag and drop</span>
                        )}
                      </label>
                    </div>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="newsletter"
                        onCheckedChange={(checked) =>
                          setValue("newsletterOptIn", checked as boolean)
                        }
                        className="mt-0.5 data-[state=checked]:bg-rose data-[state=checked]:border-rose"
                      />
                      <Label
                        htmlFor="newsletter"
                        className="text-sm text-brown-light font-normal cursor-pointer"
                      >
                        Subscribe to our newsletter for updates and special offers
                      </Label>
                    </div>

                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="terms"
                        onCheckedChange={(checked) =>
                          setValue("termsAgreed", checked as true, { shouldValidate: true })
                        }
                        className="mt-0.5 data-[state=checked]:bg-rose data-[state=checked]:border-rose"
                      />
                      <Label
                        htmlFor="terms"
                        className="text-sm text-brown-light font-normal cursor-pointer"
                      >
                        I agree to the terms and conditions and understand that a deposit is required to confirm my order <span className="text-rose">*</span>
                      </Label>
                    </div>
                    {errors.termsAgreed && (
                      <p className="text-red-500 text-xs">{errors.termsAgreed.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting || fileUploading}
                    className="w-full h-14 bg-rose hover:bg-rose-dark text-white text-lg font-medium rounded-xl shadow-elegant hover:shadow-elegant-lg transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Submitting...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="h-5 w-5" />
                        Submit Inquiry
                      </span>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
