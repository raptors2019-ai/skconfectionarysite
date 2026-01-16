import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const list = query({
  args: {
    category: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { category } = args;
    const flavours = category
      ? await ctx.db
          .query("flavours")
          .withIndex("by_category", (q) => q.eq("category", category))
          .collect()
      : await ctx.db.query("flavours").collect();

    return flavours.sort((a, b) => a.sortOrder - b.sortOrder);
  },
});

export const listAvailable = query({
  args: {
    category: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { category } = args;
    const flavours = category
      ? await ctx.db
          .query("flavours")
          .withIndex("by_category", (q) => q.eq("category", category))
          .collect()
      : await ctx.db.query("flavours").collect();

    return flavours
      .filter((f) => f.available)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  },
});

export const get = query({
  args: { id: v.id("flavours") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    category: v.optional(v.string()),
    description: v.optional(v.string()),
    available: v.boolean(),
    sortOrder: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("flavours", args);
  },
});

export const update = mutation({
  args: {
    id: v.id("flavours"),
    name: v.optional(v.string()),
    category: v.optional(v.string()),
    description: v.optional(v.string()),
    available: v.optional(v.boolean()),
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
  args: { id: v.id("flavours") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
