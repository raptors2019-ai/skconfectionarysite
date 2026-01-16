import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const list = query({
  args: {
    category: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { category } = args;
    const pricing = category
      ? await ctx.db
          .query("pricing")
          .withIndex("by_category", (q) => q.eq("category", category))
          .collect()
      : await ctx.db.query("pricing").collect();

    return pricing.sort((a, b) => a.sortOrder - b.sortOrder);
  },
});

export const get = query({
  args: { id: v.id("pricing") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const create = mutation({
  args: {
    category: v.string(),
    name: v.string(),
    servings: v.optional(v.string()),
    price: v.number(),
    description: v.optional(v.string()),
    sortOrder: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("pricing", args);
  },
});

export const update = mutation({
  args: {
    id: v.id("pricing"),
    category: v.optional(v.string()),
    name: v.optional(v.string()),
    servings: v.optional(v.string()),
    price: v.optional(v.number()),
    description: v.optional(v.string()),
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
  args: { id: v.id("pricing") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
