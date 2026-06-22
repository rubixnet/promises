"use client"
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { 
  FileText, 
  MapPin, 
  Scale,
  ArrowRight, 
  Lock,
  History
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] text-neutral-900 font-sans flex flex-col selection:bg-neutral-200 antialiased">
      
      <header className="w-full">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-bold text-sm tracking-tight uppercase">Trust Registry</span>
          <nav className="flex items-center gap-4">
            <Link
              href="/login"
              className={cn(buttonVariants({ variant: "secondary" }), )}
            >
              Login
            </Link>
          </nav>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col items-center pt-24 pb-24 px-6 max-w-5xl mx-auto w-full">
        
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-100 border border-neutral-300 rounded-sm mb-8 text-xs font-mono text-neutral-600 uppercase tracking-wider">
            <Lock className="w-3 h-3" />
            Public Immutable Ledger
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-[64px] font-bold tracking-tight text-balance leading-[1.05] text-black">
            Accountability you can mathematically prove.
          </h1>
          
          <p className="mt-6 text-lg text-neutral-600 max-w-2xl mx-auto text-balance leading-relaxed">
            A permanent public record of your agreements. Review exact location constraints, track record history, and fulfillment rates before executing a deal.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/onboarding"
              className={cn(
                buttonVariants({ size: "lg" }),
              )}
            >
              Login Page
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <Link
              href="/onboarding"
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
              )}
            >
              Onboarding Page (in progress)
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>

        <div className="mt-32 w-full grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-neutral-300 rounded-md p-8 flex flex-col">
            <FileText className="w-6 h-6 text-black mb-6" />
            <h3 className="text-xl font-semibold tracking-tight text-black mb-2">
              Cryptographic Ledger
            </h3>
            <p className="text-neutral-600 leading-relaxed text-sm">
              Every initiated promise is bound to two verified identities. Resolutions (fulfilled or broken) are permanently appended to both users' public records. Data cannot be manipulated or deleted retroactively.
            </p>
          </div>

          <div className="bg-white border border-neutral-300 rounded-md p-8 flex flex-col">
            <MapPin className="w-6 h-6 text-black mb-6" />
            <h3 className="text-xl font-semibold tracking-tight text-black mb-2">
              Device-Level Anchoring
            </h3>
            <p className="text-neutral-600 leading-relaxed text-sm">
              Anonymity enables fraud. We extract exact GPS coordinates during initialization to establish a regional anchor, preventing reputation farming via remote networks and VPNs.
            </p>
          </div>

          <div className="bg-white border border-neutral-300 rounded-md p-8 flex flex-col">
            <Scale className="w-6 h-6 text-black mb-6" />
            <h3 className="text-xl font-semibold tracking-tight text-black mb-2">
              Contextual Scoring Engine
            </h3>
            <p className="text-neutral-600 leading-relaxed text-sm">
              Trust is not absolute; it is regional. The algorithm calculates bifurcated scores (Global vs. Local) to provide accurate risk assessments based on geographical proximity to the counterparty.
            </p>
          </div>

          <div className="bg-white border border-neutral-300 rounded-md p-8 flex flex-col">
            <History className="w-6 h-6 text-black mb-6" />
            <h3 className="text-xl font-semibold tracking-tight text-black mb-2">
              Gated Resolution Reporting
            </h3>
            <p className="text-neutral-600 leading-relaxed text-sm">
              Arbitrary reviews are banned. A user can only submit a resolution report (and alter a counterparty's score) if an active, mutual contract exists on the ledger between both identities.
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}