import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Products for shop
  products: defineTable({
    name: v.string(),
    description: v.optional(v.string()),
    price: v.number(),
    category: v.optional(v.string()),
    images: v.array(v.string()), // array of storage IDs
    variants: v.optional(
      v.array(
        v.object({
          name: v.string(),
          price: v.number(),
        })
      )
    ),
    available: v.boolean(),
  }).index("by_category", ["category"]),

  // Gallery images
  galleryImages: defineTable({
    category: v.string(), // 'wedding', 'celebration', 'desserts'
    storageId: v.string(), // Convex file storage ID
    url: v.string(), // Public URL
    altText: v.optional(v.string()),
    sortOrder: v.number(),
  }).index("by_category", ["category"]),

  // Orders from shop
  orders: defineTable({
    stripeSessionId: v.optional(v.string()),
    customerEmail: v.string(),
    customerName: v.optional(v.string()),
    customerPhone: v.optional(v.string()),
    items: v.array(
      v.object({
        productId: v.id("products"),
        name: v.string(),
        price: v.number(),
        quantity: v.number(),
        variant: v.optional(v.string()),
      })
    ),
    total: v.number(),
    status: v.string(), // 'pending', 'confirmed', 'completed', 'cancelled'
    shippingAddress: v.optional(
      v.object({
        street: v.string(),
        city: v.string(),
        province: v.string(),
        postalCode: v.string(),
      })
    ),
    notes: v.optional(v.string()),
  })
    .index("by_status", ["status"])
    .index("by_email", ["customerEmail"]),

  // Inquiry form submissions
  inquiries: defineTable({
    fullName: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    eventDate: v.optional(v.string()), // ISO date string
    serviceType: v.optional(v.string()),
    heardFrom: v.optional(v.string()),
    message: v.optional(v.string()),
    fileStorageId: v.optional(v.string()),
    newsletterOptIn: v.boolean(),
    status: v.string(), // 'new', 'contacted', 'quoted', 'booked'
  }).index("by_status", ["status"]),

  // Pricing data (editable from admin)
  pricing: defineTable({
    category: v.string(),
    name: v.string(),
    servings: v.optional(v.string()),
    price: v.number(),
    description: v.optional(v.string()),
    sortOrder: v.number(),
  }).index("by_category", ["category"]),

  // Flavours
  flavours: defineTable({
    name: v.string(),
    category: v.optional(v.string()), // 'classic', 'premium', 'seasonal'
    description: v.optional(v.string()),
    available: v.boolean(),
    sortOrder: v.number(),
  }).index("by_category", ["category"]),

  // Site settings
  siteSettings: defineTable({
    key: v.string(),
    value: v.any(),
  }).index("by_key", ["key"]),
});
