import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const categories = [
  { name: "Electronics", slug: "electronics" },
  { name: "Home & Garden", slug: "home-garden" },
  { name: "Fashion", slug: "fashion" },
  { name: "Books", slug: "books" },
  { name: "Sports & Outdoors", slug: "sports-outdoors" },
  { name: "Health & Beauty", slug: "health-beauty" },
];

const products = [
  {
    name: "Wireless Noise-Cancelling Headphones",
    slug: "wireless-noise-cancelling-headphones",
    description: "Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio.",
    price: 299.99,
    imageUrl: "https://picsum.photos/seed/headphones/600/450",
    affiliateUrl: "https://example.com/headphones",
    vendor: "SoundMax",
    featured: true,
    categorySlug: "electronics",
  },
  {
    name: "Smart Home Speaker",
    slug: "smart-home-speaker",
    description: "Voice-controlled smart speaker with room-filling sound, smart home hub, and built-in assistant.",
    price: 129.99,
    imageUrl: "https://picsum.photos/seed/speaker/600/450",
    affiliateUrl: "https://example.com/speaker",
    vendor: "HomeAI",
    featured: true,
    categorySlug: "electronics",
  },
  {
    name: "Ergonomic Office Chair",
    slug: "ergonomic-office-chair",
    description: "Adjustable lumbar support, breathable mesh back, and premium cushioning for all-day comfort.",
    price: 449.00,
    imageUrl: "https://picsum.photos/seed/chair/600/450",
    affiliateUrl: "https://example.com/chair",
    vendor: "ComfortPro",
    featured: true,
    categorySlug: "home-garden",
  },
  {
    name: "Plant-Based Cookbook",
    slug: "plant-based-cookbook",
    description: "200+ delicious plant-based recipes for breakfast, lunch, dinner, and dessert.",
    price: 24.99,
    imageUrl: "https://picsum.photos/seed/cookbook/600/450",
    affiliateUrl: "https://example.com/cookbook",
    vendor: "GreenKitchen",
    featured: true,
    categorySlug: "books",
  },
  {
    name: "Ultra-Light Running Shoes",
    slug: "ultra-light-running-shoes",
    description: "Lightweight responsive cushioning with breathable upper for peak performance.",
    price: 159.99,
    imageUrl: "https://picsum.photos/seed/shoes/600/450",
    affiliateUrl: "https://example.com/shoes",
    vendor: "SpeedFit",
    featured: true,
    categorySlug: "fashion",
  },
  {
    name: "Yoga Mat Premium",
    slug: "yoga-mat-premium",
    description: "Extra-thick non-slip yoga mat with alignment lines, carrying strap included.",
    price: 68.00,
    imageUrl: "https://picsum.photos/seed/yogamat/600/450",
    affiliateUrl: "https://example.com/yogamat",
    vendor: "ZenFit",
    featured: true,
    categorySlug: "sports-outdoors",
  },
  {
    name: "Smartwatch Pro",
    slug: "smartwatch-pro",
    description: "Advanced health monitoring, GPS tracking, 7-day battery, and always-on display.",
    price: 349.00,
    imageUrl: "https://picsum.photos/seed/watch/600/450",
    affiliateUrl: "https://example.com/watch",
    vendor: "TechWear",
    featured: false,
    categorySlug: "electronics",
  },
  {
    name: "LED Desk Lamp",
    slug: "led-desk-lamp",
    description: "Adjustable color temperature, wireless charging base, and touch controls.",
    price: 79.99,
    imageUrl: "https://picsum.photos/seed/lamp/600/450",
    affiliateUrl: "https://example.com/lamp",
    vendor: "Brightify",
    featured: false,
    categorySlug: "home-garden",
  },
  {
    name: "Denim Jacket Classic",
    slug: "denim-jacket-classic",
    description: "Timeless denim jacket with a modern fit. 100% organic cotton.",
    price: 89.00,
    imageUrl: "https://picsum.photos/seed/jacket/600/450",
    affiliateUrl: "https://example.com/jacket",
    vendor: "UrbanThreads",
    featured: false,
    categorySlug: "fashion",
  },
  {
    name: "Resistance Bands Set",
    slug: "resistance-bands-set",
    description: "Set of 5 resistance bands with different tensions, door anchor, and carrying bag.",
    price: 29.99,
    imageUrl: "https://picsum.photos/seed/bands/600/450",
    affiliateUrl: "https://example.com/bands",
    vendor: "FitGear",
    featured: false,
    categorySlug: "sports-outdoors",
  },
  {
    name: "Vitamin C Serum",
    slug: "vitamin-c-serum",
    description: "Brightening vitamin C serum with hyaluronic acid and vitamin E.",
    price: 34.99,
    imageUrl: "https://picsum.photos/seed/serum/600/450",
    affiliateUrl: "https://example.com/serum",
    vendor: "GlowLab",
    featured: false,
    categorySlug: "health-beauty",
  },
  {
    name: "Fiction Bestseller Collection",
    slug: "fiction-bestseller-collection",
    description: "Box set of top 5 fiction bestsellers of the year.",
    price: 59.99,
    imageUrl: "https://picsum.photos/seed/books/600/450",
    affiliateUrl: "https://example.com/books",
    vendor: "PageTurner Press",
    featured: false,
    categorySlug: "books",
  },
  {
    name: "Portable Bluetooth Speaker",
    slug: "portable-bluetooth-speaker",
    description: "Waterproof portable speaker with 360-degree sound and 12-hour battery.",
    price: 49.99,
    imageUrl: "https://picsum.photos/seed/bluetooth/600/450",
    affiliateUrl: "https://example.com/bluetooth",
    vendor: "SoundMax",
    featured: false,
    categorySlug: "electronics",
  },
  {
    name: "Organic Cotton Towel Set",
    slug: "organic-cotton-towel-set",
    description: "Set of 6 premium organic cotton towels in assorted colors.",
    price: 69.99,
    imageUrl: "https://picsum.photos/seed/towels/600/450",
    affiliateUrl: "https://example.com/towels",
    vendor: "EcoHome",
    featured: false,
    categorySlug: "home-garden",
  },
  {
    name: "Natural Lip Balm Trio",
    slug: "natural-lip-balm-trio",
    description: "Set of 3 organic lip balms in vanilla, mint, and citrus.",
    price: 12.99,
    imageUrl: "https://picsum.photos/seed/lipbalm/600/450",
    affiliateUrl: "https://example.com/lipbalm",
    vendor: "PureNature",
    featured: false,
    categorySlug: "health-beauty",
  },
];

async function main() {
  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }

  for (const product of products) {
    const category = await prisma.category.findUnique({
      where: { slug: product.categorySlug },
    });
    if (!category) {
      console.warn(`Category ${product.categorySlug} not found, skipping ${product.name}`);
      continue;
    }
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: {
        name: product.name,
        slug: product.slug,
        description: product.description,
        price: product.price,
        imageUrl: product.imageUrl,
        affiliateUrl: product.affiliateUrl,
        vendor: product.vendor,
        featured: product.featured,
        categoryId: category.id,
      },
    });
  }

  console.log("Seed complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
