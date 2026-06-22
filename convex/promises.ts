import { mutation, query } from "./_generated/server"
import { v } from "convex/values"

export const draftPromise = mutation({
    args: {
        partnerHandle: v.string(),
        terms: v.string(),
    },
    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) throw new Error("Unauthorized");

        const creator = await ctx.db
            .query('users')
            .withIndex("by_workos_id", (q) => q.eq("workosId", identity.subject))
            .first();

        if (!creator) throw new Error("User not found");

        const partner = await ctx.db
            .query('users')
            .withIndex("by_handle", (q) => q.eq("handle", args.partnerHandle))
            .first();

        if (!partner) throw new Error("partner handle not found ");

        if (creator._id === partner._id) throw new Error("cannot draft a promise with yourself");

        return await ctx.db.insert("promsies", {
            creatorId: creator._id,
            partnerId: partner._id,
            terms: args.terms,
            status: "PENDING"
        })
    }
})


export const acceptPromise = mutation({
    args: {
        promiseId: v.id("promises"),
    },
    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) throw new Error("Unauthorized");

        const user = await ctx.db
            .query('users')
            .withIndex("by_workos_id", (q) => q.eq("workosId", identity.subject))
            .first();

        const promise = await ctx.db.get(args.promiseId);
        if (!promise || promise.status !== "PENDING") throw new Error("envalid promise state,")
        if (promise.partnerId !== user?._id) throw new Error("Only the partner can accept the promise")

        await ctx.db.patch(args.promiseId, { status: "ACTIVE" })
    }
})

export const resolvePromsie = mutation({
    args: {
        promiseId: v.id("promises"),
        outcome: v.union(v.literal("FULFILLED"), v.literal("BROKEN")),
        message: v.string(),
    },
    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) throw new Error("Unauthorized");

        const user = await ctx.db
            .query('users')
            .withIndex("by_workos_id", (q) => q.eq("workosId", identity.subject))
            .first();

        const promise = await ctx.db.get(args.promiseId);
        if (!promise || promise.status !== "ACTIVE") throw new Error("Promise must be ACTIVE to resolve");

        const isCreator = promise.creatorId === user?._id;
        const isPartner = promise.partnerId === user?._id;
        if (!isCreator && !isPartner) throw new Error("You are not part of this promise");

        await ctx.db.patch(args.promiseId, {
            status: "RESOLVED",
            resolution: {
                outcome: args.outcome,
                reportedById: user._id,
                message: args.message,
            },
        })

        const scoreChange = args.outcome === "FULFILLED" ? 5 : -20;

        const targetUserId = args.outcome === "FULFILLED"
            ? (isCreator ? promise.partnerId : promise.creatorId) // Both technically get it, but we update the other
            : (isCreator ? promise.partnerId : promise.creatorId); // Penalize the counterparty

        const targetUser = await ctx.db.get(targetUserId);
        if (targetUser) {
            await ctx.db.patch(targetUserId, {
                trustScore: {
                    global: targetUser.trustScore.global + scoreChange,
                    regional: targetUser.trustScore.regional + scoreChange,
                }
            });
        }

        if (args.outcome === "FULFILLED") {
            await ctx.db.patch(user._id, {
                trustScore: {
                    global: user.trustScore.global + 5,
                    regional: user.trustScore.regional + 5,
                }
            });
        }
    },
});


export const getGlobalFeed = query({
    handler: async (ctx) => {
        const promises = await ctx.db
            .query("promises")
            .order("desc")
            .take(20);

        return Promise.all(
            promises.map(async (p) => {
                const creator = await ctx.db.get(p.creatorId);
                const partner = await ctx.db.get(p.partnerId);
                return { ...p, creator, partner };
            })
        );
    },
});
   