import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const completeOnboarding = mutation({
    args: {
        name: v.string(),
        handle: v.string(),
        location: v.object({
            lat: v.number(),
            lng: v.number(),
            city: v.optional(v.string()),
            country: v.optional(v.string()),
        }),
    },
    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) {
            throw new Error("Unauthorized: You must be logged in to onboard.");
        }

        const workosId = identity.subject;
        const sanitizedHandle = args.handle.toLowerCase().trim();
        const existingHandle = await ctx.db
            .query("users")
            .withIndex("by_handle", (q) => q.eq("handle", sanitizedHandle))
            .first();

        if (existingHandle) {
            throw new Error("Handle is already taken.");
        }

        const existingUser = await ctx.db
            .query("users")
            .withIndex("by_workos_id", (q) => q.eq("workosId", workosId))
            .first();

        if (existingUser) {
            throw new Error("User has already completed onboarding.");
        }

        const userId = await ctx.db.insert("users", {
            workosId: workosId,
            name: args.name,
            handle: sanitizedHandle,
            trustScore: -10,
            location: args.location,
        });
        
        return userId;
    },
});

export const getUserByHandle = query({
    args: { handle: v.string() },
    handler: async (ctx, args) => {
        const sanitizedHandle = args.handle.toLowerCase().trim();

        const user = await ctx.db
            .query("users")
            .withIndex("by_handle", (q) => q.eq("handle", sanitizedHandle))
            .first();

        return user;
    },
});

export const getCurrentUser = query({
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();

        if (!identity) {
            return null;
        }

        const user = await ctx.db
            .query("users")
            .withIndex("by_workos_id", (q) => q.eq("workosId", identity.subject))
            .first();

        return user || null; 
    }
})