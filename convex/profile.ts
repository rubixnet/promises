import { v } from "convex/values";
import { mutation, query } from "./_generated/server"

export const getPublicProfile = query({
    args: { handle: v.string() },
    handler: async (ctx, args) => {
        const lowerHandle = args.handle.toLowerCase();

        const user = await ctx.db
            .query('users')
            .withIndex("by_handle", (q) => q.eq("handle", lowerHandle))
            .first();

        if (!user) return null;

        const createdPromises = await ctx.db 
            .query('promises')
            .withIndex('by_creator', (q) => q.eq('creatorId', user._id))
            .collect();

            const partneredPromises = await ctx.db
                .query('promises')
                .withIndex('by_partner', (q) => q.eq('partnerId', user._id))
                .collect();

        const allPromises = [...createdPromises, ...partneredPromises]
            .sort((a, b) => b._creationTime - a._creationTime);

        const enrichedLedger = await Promise.all(
            allPromises.map(async (p) => {
                const isCreator = p.creatorId === user._id;
                const counterpartyId = isCreator ? p.partnerId : p.creatorId;
                const counterparty = await ctx.db.get(counterpartyId);

                return { 
                    id: p._id, 
                    status: p.status, 
                    terms: p.terms, 
                    createdAt: p._creationTime, 
                    resolution: p.resolution,
                    counterparty: {
                        name: counterparty?.name,
                        handle: counterparty?.handle,
                        avatar: counterparty?.avatarUrl,
                    }

                }
            })
        )

        return {
            identity: user, 
            ledger: enrichedLedger,
        }
    }
})

// will for now won't add an option to update identity / profile and later will have a limit on this,  
// how many times a user can update it, will also show the user the number of times they have done something like instagram. 