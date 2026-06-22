"use client"

import React, { createContext, useContext } from "react";
import { Id } from "../../convex/_generated/dataModel";

export interface User {
  _id: Id<"users">;
  workosId: string;
  name: string;
  handle: string;
  trustScore: number;
  avatarUrl?: string;
}

const UserContext = createContext<User | null | undefined>(undefined);

interface UserProviderProp {
    children: React.ReactNode;
    user: User | null; 
}

export function UserProvider({ children, user }: UserProviderProp) {
    return (
        <UserContext.Provider value={user}>
            {children}
        </UserContext.Provider>
    );
} 

export function useUser() {
    const context = useContext(UserContext); 
    
    if (context === undefined) {
        throw new Error("useUser must be used within a UserProvider");
    }
    
    return context; 
}