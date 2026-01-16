/**
 * Gallery Scraping Script
 *
 * This script uses Playwright to scrape gallery images from the original
 * SK Confectionery Wix website and upload them to Convex storage.
 *
 * Usage:
 *   npx ts-node scripts/scrape-gallery.ts
 *
 * Prerequisites:
 *   - npm install playwright @playwright/test
 *   - Set CONVEX_URL environment variable
 */

import { chromium, Page } from "playwright";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../convex/_generated/api";
import * as fs from "fs";
import * as path from "path";

const CONVEX_URL = process.env.NEXT_PUBLIC_CONVEX_URL!;
const client = new ConvexHttpClient(CONVEX_URL);

const PAGES_TO_SCRAPE = [
  {
    url: "https://www.skconfectionery.ca/wedding-cakes",
    category: "wedding",
  },
  {
    url: "https://www.skconfectionery.ca/celebration-cakes",
    category: "celebration",
  },
  {
    url: "https://www.skconfectionery.ca/desserts",
    category: "desserts",
  },
];

const SCRAPED_DIR = "./scraped";

async function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function downloadImage(
  url: string,
  filename: string
): Promise<Buffer | null> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.error(`Failed to download ${url}: ${response.status}`);
      return null;
    }
    const buffer = await response.arrayBuffer();
    return Buffer.from(buffer);
  } catch (error) {
    console.error(`Error downloading ${url}:`, error);
    return null;
  }
}

async function extractImagesFromPage(page: Page): Promise<string[]> {
  // Wait for images to load
  await page.waitForTimeout(3000);

  // Try to load more images by scrolling
  await page.evaluate(async () => {
    const delay = (ms: number) =>
      new Promise((resolve) => setTimeout(resolve, ms));
    for (let i = 0; i < 5; i++) {
      window.scrollBy(0, window.innerHeight);
      await delay(500);
    }
    window.scrollTo(0, 0);
  });

  await page.waitForTimeout(2000);

  // Extract image URLs from various Wix gallery components
  const imageUrls = await page.evaluate(() => {
    const urls: string[] = [];

    // Get images from standard img tags
    document.querySelectorAll("img").forEach((img) => {
      const src = img.src || img.getAttribute("data-src") || "";
      if (src.includes("wixstatic.com") && !src.includes("logo")) {
        // Get highest resolution version
        const highResSrc = src.replace(/\/v1\/fill\/[^/]+\//, "/v1/fill/w_1200,h_1200/");
        urls.push(highResSrc);
      }
    });

    // Get background images
    document.querySelectorAll('[style*="background-image"]').forEach((el) => {
      const style = window.getComputedStyle(el);
      const bgImage = style.backgroundImage;
      const match = bgImage.match(/url\(["']?([^"')]+)["']?\)/);
      if (match && match[1].includes("wixstatic.com")) {
        urls.push(match[1]);
      }
    });

    // Get images from Wix galleries (data attributes)
    document.querySelectorAll("[data-image-href]").forEach((el) => {
      const href = el.getAttribute("data-image-href");
      if (href && href.includes("wixstatic.com")) {
        urls.push(href);
      }
    });

    return [...new Set(urls)]; // Remove duplicates
  });

  return imageUrls;
}

async function uploadToConvex(
  buffer: Buffer,
  category: string,
  index: number
): Promise<void> {
  try {
    // Generate upload URL
    const uploadUrl = await client.mutation(api.files.generateUploadUrl);

    // Upload the file
    const response = await fetch(uploadUrl, {
      method: "POST",
      headers: { "Content-Type": "image/jpeg" },
      body: buffer,
    });

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status}`);
    }

    const { storageId } = await response.json();

    // Get the public URL
    const url = await client.query(api.files.getUrl, { storageId });

    // Save to gallery
    await client.mutation(api.gallery.create, {
      category,
      storageId,
      url: url || storageId,
      altText: `${category} cake ${index + 1}`,
      sortOrder: index,
    });

    console.log(`  Uploaded image ${index + 1} to Convex`);
  } catch (error) {
    console.error(`  Error uploading image ${index + 1}:`, error);
  }
}

async function scrapeGalleryPage(
  page: Page,
  url: string,
  category: string
): Promise<void> {
  console.log(`\nScraping ${category} from ${url}...`);

  await page.goto(url, { waitUntil: "networkidle" });

  const imageUrls = await extractImagesFromPage(page);
  console.log(`  Found ${imageUrls.length} images`);

  // Create category directory for local backup
  const categoryDir = path.join(SCRAPED_DIR, category);
  await ensureDir(categoryDir);

  for (let i = 0; i < imageUrls.length; i++) {
    const imageUrl = imageUrls[i];
    const filename = `${category}-${i + 1}.jpg`;

    console.log(`  Downloading ${filename}...`);

    const buffer = await downloadImage(imageUrl, filename);
    if (buffer) {
      // Save locally as backup
      fs.writeFileSync(path.join(categoryDir, filename), buffer);

      // Upload to Convex
      await uploadToConvex(buffer, category, i);
    }
  }
}

async function main() {
  console.log("Starting gallery scraper...\n");

  await ensureDir(SCRAPED_DIR);

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  });
  const page = await context.newPage();

  try {
    for (const pageInfo of PAGES_TO_SCRAPE) {
      await scrapeGalleryPage(page, pageInfo.url, pageInfo.category);
    }
  } catch (error) {
    console.error("Scraping error:", error);
  } finally {
    await browser.close();
  }

  console.log("\nScraping complete!");
  console.log(`Images saved to ${SCRAPED_DIR}`);
}

main().catch(console.error);
