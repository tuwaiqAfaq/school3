import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  texts: defineTable({
    content: v.string(),
    timestamp: v.number(),
  }).index("by_timestamp", ["timestamp"]),
  
  displaySettings: defineTable({
    isVisible: v.boolean(),
    backgroundColor: v.string(),
    textColor: v.string(),
    fontSize: v.string(),
  }),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
