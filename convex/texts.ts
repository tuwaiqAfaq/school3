import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const addText = mutation({
  args: { content: v.string() },
  handler: async (ctx, args) => {
    if (!args.content.trim()) {
      throw new Error("النص لا يمكن أن يكون فارغاً");
    }
    
    await ctx.db.insert("texts", {
      content: args.content.trim(),
      timestamp: Date.now(),
    });
  },
});

export const getLatestTexts = query({
  args: {},
  handler: async (ctx) => {
    const texts = await ctx.db
      .query("texts")
      .withIndex("by_timestamp")
      .order("desc")
      .take(12);
    
    return texts;
  },
});

export const clearAllTexts = mutation({
  args: {},
  handler: async (ctx) => {
    const texts = await ctx.db.query("texts").collect();
    for (const text of texts) {
      await ctx.db.delete(text._id);
    }
  },
});
