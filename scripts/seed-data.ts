/**
 * Seed Data Script
 *
 * This script populates the database with initial data for pricing and flavours.
 *
 * Usage:
 *   npx ts-node scripts/seed-data.ts
 *
 * Prerequisites:
 *   - Set NEXT_PUBLIC_CONVEX_URL environment variable
 */

import { ConvexHttpClient } from "convex/browser";
import { api } from "../convex/_generated/api";

const CONVEX_URL = process.env.NEXT_PUBLIC_CONVEX_URL!;
const client = new ConvexHttpClient(CONVEX_URL);

const pricingData = [
  // Single Tier
  { category: "single-tier", name: '6" Round', servings: "8-10 servings", price: 85, sortOrder: 0 },
  { category: "single-tier", name: '8" Round', servings: "16-20 servings", price: 115, sortOrder: 1 },
  { category: "single-tier", name: '10" Round', servings: "28-35 servings", price: 160, sortOrder: 2 },

  // Two Tier
  { category: "two-tier", name: '6" + 8"', servings: "24-30 servings", price: 220, description: "Perfect for intimate celebrations", sortOrder: 0 },
  { category: "two-tier", name: '8" + 10"', servings: "44-55 servings", price: 300, description: "Great for medium gatherings", sortOrder: 1 },
  { category: "two-tier", name: '6" + 8" + 10"', servings: "52-65 servings", price: 380, description: "Three-tier elegance", sortOrder: 2 },

  // Multi-tier
  { category: "multi-tier", name: '6" + 8" + 10" + 12"', servings: "90-110 servings", price: 520, description: "Four-tier grandeur", sortOrder: 0 },
  { category: "multi-tier", name: '6" + 8" + 10" + 12" + 14"', servings: "130-160 servings", price: 700, description: "Five-tier showstopper", sortOrder: 1 },

  // Faux Tiers
  { category: "faux-tiers", name: "Faux Tier Addition", price: 45, description: "Decorated styrofoam tier for added height", sortOrder: 0 },

  // Slab Cakes
  { category: "slab-cakes", name: "Quarter Sheet", servings: "12-16 servings", price: 65, sortOrder: 0 },
  { category: "slab-cakes", name: "Half Sheet", servings: "24-32 servings", price: 95, sortOrder: 1 },
  { category: "slab-cakes", name: "Full Sheet", servings: "48-64 servings", price: 150, sortOrder: 2 },
];

const flavoursData = [
  // Classic
  { name: "Vanilla", category: "classic", description: "Classic Madagascar vanilla bean", sortOrder: 0 },
  { name: "Chocolate", category: "classic", description: "Rich Belgian chocolate", sortOrder: 1 },
  { name: "Red Velvet", category: "classic", description: "Traditional with cream cheese frosting", sortOrder: 2 },
  { name: "Carrot", category: "classic", description: "Spiced with walnuts and cream cheese", sortOrder: 3 },
  { name: "Lemon", category: "classic", description: "Fresh lemon zest with lemon curd", sortOrder: 4 },
  { name: "Marble", category: "classic", description: "Swirl of vanilla and chocolate", sortOrder: 5 },

  // Premium
  { name: "Salted Caramel", category: "premium", description: "House-made caramel with sea salt", sortOrder: 0 },
  { name: "Strawberry Champagne", category: "premium", description: "Fresh strawberries with champagne", sortOrder: 1 },
  { name: "Mocha", category: "premium", description: "Espresso infused chocolate", sortOrder: 2 },
  { name: "Pistachio", category: "premium", description: "Premium pistachio with rose water", sortOrder: 3 },
  { name: "Cookies & Cream", category: "premium", description: "Oreo studded vanilla", sortOrder: 4 },
  { name: "Dulce de Leche", category: "premium", description: "Argentine caramel swirl", sortOrder: 5 },

  // Seasonal
  { name: "Pumpkin Spice", category: "seasonal", description: "Fall favorite with cream cheese", sortOrder: 0 },
  { name: "Gingerbread", category: "seasonal", description: "Holiday spiced perfection", sortOrder: 1 },
  { name: "Eggnog", category: "seasonal", description: "Festive holiday flavor", sortOrder: 2 },
  { name: "Fresh Berry", category: "seasonal", description: "Seasonal mixed berries", sortOrder: 3 },
];

const sampleProducts = [
  {
    name: "Classic Vanilla Cupcakes",
    description: "A dozen fluffy vanilla cupcakes topped with creamy vanilla buttercream.",
    price: 36,
    category: "Cupcakes",
    images: [],
    available: true,
  },
  {
    name: "Chocolate Decadence Cupcakes",
    description: "Rich chocolate cupcakes with dark chocolate ganache frosting.",
    price: 38,
    category: "Cupcakes",
    images: [],
    available: true,
  },
  {
    name: "Assorted Macarons Box",
    description: "Box of 12 French macarons in assorted flavors.",
    price: 28,
    category: "Macarons",
    images: [],
    available: true,
  },
  {
    name: "Cake Pop Bouquet",
    description: "Dozen cake pops in your choice of flavor, beautifully decorated.",
    price: 30,
    category: "Cake Pops",
    images: [],
    available: true,
  },
  {
    name: "Brownie Bites",
    description: "Dozen fudgy chocolate brownie bites.",
    price: 24,
    category: "Brownies",
    images: [],
    available: true,
  },
];

async function seedPricing() {
  console.log("Seeding pricing data...");
  for (const item of pricingData) {
    try {
      await client.mutation(api.pricing.create, item);
      console.log(`  Created pricing: ${item.name}`);
    } catch (error) {
      console.error(`  Error creating ${item.name}:`, error);
    }
  }
}

async function seedFlavours() {
  console.log("\nSeeding flavours data...");
  for (const item of flavoursData) {
    try {
      await client.mutation(api.flavours.create, {
        ...item,
        available: true,
      });
      console.log(`  Created flavour: ${item.name}`);
    } catch (error) {
      console.error(`  Error creating ${item.name}:`, error);
    }
  }
}

async function seedProducts() {
  console.log("\nSeeding sample products...");
  for (const product of sampleProducts) {
    try {
      await client.mutation(api.products.create, product);
      console.log(`  Created product: ${product.name}`);
    } catch (error) {
      console.error(`  Error creating ${product.name}:`, error);
    }
  }
}

async function main() {
  console.log("Starting data seeding...\n");

  if (!CONVEX_URL) {
    console.error("Error: NEXT_PUBLIC_CONVEX_URL environment variable is not set");
    process.exit(1);
  }

  await seedPricing();
  await seedFlavours();
  await seedProducts();

  console.log("\nSeeding complete!");
}

main().catch(console.error);
