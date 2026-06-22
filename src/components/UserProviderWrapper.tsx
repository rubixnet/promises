"use client"

import React from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { UserProvider } from "@/hooks/useUser";

export function UserProviderWrapper({ children }: { children: React.ReactNode }) {
    const user = useQuery(api.users.getCurrentUser);

    return (
        <UserProvider user={user ?? null}>
            {children}
        </UserProvider>
    );
}
