import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const list = query({
  args: {
    status: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    if (args.status) {
      const status = args.status;
      return await ctx.db
        .query("inquiries")
        .withIndex("by_status", (q) => q.eq("status", status))
        .collect();
    }
    return await ctx.db.query("inquiries").order("desc").collect();
  },
});

export const get = query({
  args: { id: v.id("inquiries") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const create = mutation({
  args: {
    fullName: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    eventDate: v.optional(v.string()),
    serviceType: v.optional(v.string()),
    heardFrom: v.optional(v.string()),
    message: v.optional(v.string()),
    fileStorageId: v.optional(v.string()),
    newsletterOptIn: v.boolean(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("inquiries", {
      ...args,
      status: "new",
    });
  },
});

export const updateStatus = mutation({
  args: {
    id: v.id("inquiries"),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: args.status });
  },
});

export const remove = mutation({
  args: { id: v.id("inquiries") },
  handler: async (ctx, args) => {
    const inquiry = await ctx.db.get(args.id);
    if (inquiry?.fileStorageId) {
      await ctx.storage.delete(inquiry.fileStorageId as any);
    }
    await ctx.db.delete(args.id);
  },
});
