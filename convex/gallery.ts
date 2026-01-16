import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const list = query({
  args: {
    category: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { category } = args;
    const images = category
      ? await ctx.db
          .query("galleryImages")
          .withIndex("by_category", (q) => q.eq("category", category))
          .collect()
      : await ctx.db.query("galleryImages").collect();

    return images.sort((a, b) => a.sortOrder - b.sortOrder);
  },
});

export const get = query({
  args: { id: v.id("galleryImages") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const create = mutation({
  args: {
    category: v.string(),
    storageId: v.string(),
    url: v.string(),
    altText: v.optional(v.string()),
    sortOrder: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("galleryImages", args);
  },
});

export const update = mutation({
  args: {
    id: v.id("galleryImages"),
    category: v.optional(v.string()),
    storageId: v.optional(v.string()),
    url: v.optional(v.string()),
    altText: v.optional(v.string()),
    sortOrder: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    const filteredUpdates = Object.fromEntries(
      Object.entries(updates).filter(([, v]) => v !== undefined)
    );
    await ctx.db.patch(id, filteredUpdates);
  },
});

export const remove = mutation({
  args: { id: v.id("galleryImages") },
  handler: async (ctx, args) => {
    const image = await ctx.db.get(args.id);
    if (image) {
      await ctx.storage.delete(image.storageId as any);
      await ctx.db.delete(args.id);
    }
  },
});

export const reorder = mutation({
  args: {
    updates: v.array(
      v.object({
        id: v.id("galleryImages"),
        sortOrder: v.number(),
      })
    ),
  },
  handler: async (ctx, args) => {
    for (const update of args.updates) {
      await ctx.db.patch(update.id, { sortOrder: update.sortOrder });
    }
  },
});
