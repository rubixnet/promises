"use client"

import React from "react";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { UserProviderWrapper } from "@/components/UserProviderWrapper";

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export function ConvexClientProvider({ children }: { children: React.ReactNode }) {
  return (
    <ConvexProvider client={convex}>
      <UserProviderWrapper>
        {children}
      </UserProviderWrapper>
    </ConvexProvider>
  );
}
