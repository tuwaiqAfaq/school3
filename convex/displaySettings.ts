import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getDisplaySettings = query({
  args: {},
  handler: async (ctx) => {
    const settings = await ctx.db.query("displaySettings").first();
    
    if (!settings) {
      // إرجاع إعدادات افتراضية
      return {
        isVisible: true,
        backgroundColor: "#ffffff",
        textColor: "#1f2937",
        fontSize: "text-lg",
      };
    }
    
    return settings;
  },
});

export const updateDisplaySettings = mutation({
  args: {
    isVisible: v.optional(v.boolean()),
    backgroundColor: v.optional(v.string()),
    textColor: v.optional(v.string()),
    fontSize: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existingSettings = await ctx.db.query("displaySettings").first();
    
    if (!existingSettings) {
      await ctx.db.insert("displaySettings", {
        isVisible: args.isVisible ?? true,
        backgroundColor: args.backgroundColor ?? "#ffffff",
        textColor: args.textColor ?? "#1f2937",
        fontSize: args.fontSize ?? "text-lg",
      });
    } else {
      await ctx.db.patch(existingSettings._id, {
        ...(args.isVisible !== undefined && { isVisible: args.isVisible }),
        ...(args.backgroundColor && { backgroundColor: args.backgroundColor }),
        ...(args.textColor && { textColor: args.textColor }),
        ...(args.fontSize && { fontSize: args.fontSize }),
      });
    }
  },
});
