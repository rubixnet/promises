"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Plus, CheckCircle2, Clock } from "lucide-react";

export default function HomePage() {
  const recentPromises = [
    {
      id: "PRM-1",
      creator: { name: "Alex Mercer", handle: "alexm", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
      partner: { name: "Sarah K.", handle: "sarah_k", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
      description: "Delivery of custom frontend dashboard codebase for the new internal tool.",
      status: "verified",
      time: "2h ago",
    },
    {
      id: "PRM-2",
      creator: { name: "John Doe", handle: "johndoe", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John" },
      partner: { name: "Elena V.", handle: "elena_v", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena" },
      description: "Transfer of UI/UX Figma assets and design system tokens.",
      status: "pending",
      time: "5h ago",
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-neutral-900 font-sans pb-24">
      
      <header className="w-full">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-lg tracking-tight">Promises</span>
          <div className="flex items-center gap-4"> 
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 pt-10 flex flex-col gap-8">
        
        <div className="bg-white rounded-2xl p-6 border border-neutral-200/60 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-neutral-900">Initiate an agreement</h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <Input 
                placeholder="Find a user by handle..." 
              />
            </div>
            <Button className="">
              <Plus className="w-4 h-4 mr-2" />
              Draft Promise
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between px-1">
            <h3 className="font-semibold text-lg tracking-tight text-neutral-900">Public Ledger</h3>
          </div>

          {recentPromises.map((promise) => (
            <div 
              key={promise.id} 
              className="bg-white rounded-2xl p-6 border border-neutral-200/60 shadow-sm flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <Avatar className="w-9 h-9 border-2 border-white bg-neutral-100">
                      <AvatarImage src={promise.creator.avatar} />
                    </Avatar>
                    <Avatar className="w-9 h-9 border-2 border-white bg-neutral-100">
                      <AvatarImage src={promise.partner.avatar} />
                    </Avatar>
                  </div>
                  <div className="text-sm">
                    <span className="font-semibold text-neutral-900">{promise.creator.name}</span>
                    <span className="text-neutral-500 mx-1.5">and</span>
                    <span className="font-semibold text-neutral-900">{promise.partner.name}</span>
                  </div>
                </div>
                <span className="text-sm text-neutral-400 font-medium">{promise.time}</span>
              </div>
              <p className="text-neutral-700 leading-relaxed text-base">
                {promise.description}
              </p>

              <div className="pt-2 flex items-center">
                {promise.status === "verified" ? (
                  <div className="flex items-center gap-2 text-sm font-medium text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Fulfilled & Verified
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm font-medium text-neutral-500">
                    <Clock className="w-4 h-4 text-neutral-400" />
                    Active Agreement
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        
      </main>
    </div>
  );
}