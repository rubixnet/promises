import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    workosId: v.string(),
    name: v.string(),
    handle: v.string(),
    avatarUrl: v.optional(v.string()),
    bio: v.optional(v.string()),
    trustScore: v.number(),
    location: v.object({
      lat: v.number(),
      lng: v.number(),
      city: v.optional(v.string()),
      country: v.optional(v.string()),
      ipMatchFlag: v.optional(v.boolean()),
    }),
  })
    .index("by_workos_id", ["workosId"])
    .index("by_handle", ["handle"]),

  promises: defineTable({
    creatorId: v.id("users"),
    partnerId: v.id("users"),
    terms: v.string(),

    status: v.union(v.literal("PENDING"), v.literal("RESOLVED"), v.literal("ACTIVE")),

    resolution: v.optional(
      v.object({
        outcome: v.union(v.literal("FULFILLED"), v.literal("REJECTED")),
        reportedBy: v.id("users"),
        message: v.string(),
      })
    ),
  })
    .index("by_creator", ["creatorId"])
    .index("by_partner", ["partnerId"])
    .index("by_status", ["status"]),
});