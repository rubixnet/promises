"use client";

import { Button } from "@/components/ui/button";
import { 
  MapPin, 
  Share2, 
  Music, 
  CheckCircle,
  AlertTriangle,
  FileText,
  Lock
} from "lucide-react";

export default function StaticProfilePage() {
  const isOwner = true; 

  const profile = {
    name: "Dhiraj",
    handle: "dhiraj",
    bio: "Full-stack software developer.",
    avatarUrl: "https://upstash.com/images/team.png",
    trustScore: {
      global: 98,
      regional: 100, 
      region: "Maharashtra",
    },
    ledger: [
      {
        id: "PRM-8A92F",
        partner: "@gaurav",
        terms: "helped create a saas.",
        status: "RESOLVED",
        resolution: { 
          outcome: "FULFILLED", 
          reportedBy: "gaurav", 
          message: "codebase delivered on time and met all specifications." 
        },
        timestamp: "Oct 12, 2025"
      },
      {
        id: "PRM-4B21X",
        partner: "@raj",
        terms: "arcitecutre development for promises.",
        status: "RESOLVED",
        resolution: { 
          outcome: "FULFILLED", 
          reportedBy: "@raj", 
          message: "Excellent database schema design and Convex integration." 
        },
        timestamp: "Sep 15, 2025"
      }
    ],
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-neutral-900 font-sans pb-24 antialiased">
      
      <header className="w-full bg-white border-b border-neutral-300 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-bold text-sm tracking-tight uppercase">Promises</span>
          <span className="text-xs font-mono text-neutral-500">ID: {profile.handle.toUpperCase()}</span>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="space-y-6 md:col-span-1">
          
          <div className="bg-white border border-neutral-300 rounded-md p-6">
            <img 
              src={profile.avatarUrl} 
              alt={profile.name} 
              className="w-20 h-20 rounded-sm border border-neutral-200 bg-neutral-50 object-cover mb-4 grayscale"
            />
            <h1 className="text-xl font-bold tracking-tight text-black">{profile.name}</h1>
            <p className="text-sm font-mono text-neutral-500 mb-4">@{profile.handle}</p>
            
            <p className="text-sm text-neutral-700 leading-relaxed pb-4 border-b border-neutral-200">
              {profile.bio}
            </p>
            
            <div className="pt-4 flex items-center gap-2 text-sm text-neutral-600 font-mono">
              <MapPin className="w-4 h-4" />
              {profile.trustScore.region}
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-sm w-max font-mono">
              <Lock className="w-3 h-3" />
              GPS Verified
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white border border-neutral-300 rounded-md p-4 flex flex-col justify-between">
              <span className="text-xs font-mono text-neutral-500 uppercase">Global Score</span>
              <span className="text-3xl font-bold mt-2 text-black">{profile.trustScore.global}</span>
            </div>
            <div className="bg-white border border-neutral-300 rounded-md p-4 flex flex-col justify-between">
              <span className="text-xs font-mono text-neutral-500 uppercase">Regional Score</span>
              <span className="text-3xl font-bold mt-2 text-black">{profile.trustScore.regional}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {isOwner ? (
              <Button className="w-full rounded-md bg-black hover:bg-neutral-800 text-white shadow-none">
                Update Identity
              </Button>
            ) : (
              <Button className="w-full rounded-md bg-black hover:bg-neutral-800 text-white shadow-none">
                Draft Promise
              </Button>
            )}
            <Button variant="outline" className="w-full rounded-md bg-white border-neutral-300 shadow-none text-black hover:bg-neutral-50">
              <Share2 className="w-4 h-4 mr-2" />
              Copy Registry Link
            </Button>
          </div>
        </div>

          
          <div className="flex items-end justify-between border-b border-neutral-300 pb-2">
            <h2 className="font-semibold text-lg tracking-tight text-black">Public Ledger History</h2>
            <span className="text-xs font-mono text-neutral-500 uppercase">Immutable Record</span>
          </div>

          <div className="space-y-4">
            {profile.ledger.map((entry) => (
              <div 
                key={entry.id} 
                className="bg-white border border-neutral-300 rounded-md overflow-hidden"
              >
                <div className="bg-neutral-50 border-b border-neutral-200 px-4 py-2 flex items-center justify-between text-xs font-mono text-neutral-500">
                  <div className="flex items-center gap-4">
                    <span className="font-medium text-neutral-700">REF: {entry.id}</span>
                    <span>{entry.timestamp}</span>
                  </div>
                  <span className="text-neutral-900 font-medium">{entry.status}</span>
                </div>




                <div className="p-4 md:p-5">
                  <div className="flex items-start gap-4 mb-4">
                    <FileText className="w-5 h-5 text-neutral-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-black flex items-center gap-2 mb-1">
                        Contract with <span className="font-mono text-neutral-600 bg-neutral-100 px-1 py-0.5 rounded-sm">{entry.partner}</span>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">
                        {entry.terms}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 p-4p rounded-md border text-sm bg-emerald-50/50 border-emerald-200 text-emerald-900">
                    <div className="flex items-center gap-2 font-semibold mb-2">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      PROMISE FULFILLED
                      <span className="text-neutral-500 font-normal ml-auto text-xs font-mono">
                        Reported by {entry.resolution.reportedBy}
                      </span>
                    </div>
                    <p className="leading-relaxed opacity-90">
                      "{entry.resolution.message}"
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>


        </div>
      </div>
    // </div>
  );
}