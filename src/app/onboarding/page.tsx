"use client"

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useUser } from "@/hooks/useUser";
import { Label } from "@/components/ui/label";
import { MapPin, Loader2 } from "lucide-react";

export default function OnboardingPage() {
    const router = useRouter();
    const [step, setStep] = useState(1)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [locationError, setLocationError] = useState("")
    const [formData, setFormData] = useState({
        name: "",
        handle: "",
        lat: 0,
        lng: 0,
        city: "",
        country: "",
    })

    const handleVerifyLocationAndSubmit = async () => {
        setIsSubmitting(true)
        setLocationError("")

        if (!navigator.geolocation) {
            setLocationError("Geolocation is not supported by your browser."),
                setIsSubmitting(false)
            return
        }

        navigator.geolocation.getCurrentPosition(async (position) => {
            try {
                const finalData = {
                    ...formData,
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                }

                await completeOnboarding(finalData)

                router.push("/home")
            } catch (error) {
                setLocationError("Failed to save profile. Please try again.");
                setIsSubmitting(false);
            }
        },
            (error) => {
                setLocationError("You must allow location access to build a trust profile.");
                setIsSubmitting(false);
            },
            { enableHighAccuracy: true }
        );
    };

    const user = useUser();

    useEffect(() => {
        if (user) {
            router.push("/home")
        }
    }, [user, router])

    if (user !== null) {
        return <div className="min-h-screen bg-blue-50/30" />;
    }

    const updateField = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    return (
        <div className="min-h-screen bg-blue-50/30 flex flex-col items-center justify-center p-6 antialiased">
            <div className="w-full max-w-md">
                {step === 1 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
                                Let's set up your identity.
                            </h1>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>Display Name</Label>
                                <Input
                                    placeholder="e.g. Alex Mercer"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                            </div>
                            <div className="space-y-2">
                                    <Label>Handle</Label>
                                <div className="relative">
                                    <Input
                                        placeholder="alexmercer"
                                        value={formData.handle}
                                        onChange={(e) => setFormData({ ...formData, handle: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '') })}
                                    />
                                </div>
                            </div>
                        </div>

                        <Button
                            size="lg"
                            className="w-auto h-12"
                            onClick={() => setStep(2)}
                            disabled={formData.name.length < 2 || formData.handle.length < 3}
                        >
                            Continue 
                        </Button>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
                        <div>
                            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                            </div>
                            <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
                                Establish your trust anchor.
                            </h1>
                            <p className="text-neutral-500 mt-2 text-balance leading-relaxed">
                                To prevent scammers from using fake accounts, we require a one-time exact location verification. Your exact coordinates are never shown publicly.
                            </p>
                        </div>

                        <div className="space-y-2 pb-2">
                            <Label>Public City (Optional)</Label>
                            <Input
                                placeholder="e.g. London, UK"
                                value={formData.city}
                                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            />
                        </div>
{/* 
                        here are some issues, what this is doing is asking my browser for my perssion for locaiton 

                        and if they deny it we get nothing but I remember and can test anytime this with instagram, 

                        it doens't ask for my location and if so and I reject after signing up they send me a mail, 

                        from where they havea detected the sign in and it's tbh 100 percent accurate! 
                        
                        also we will need to make this all a form, so clicking
                            enter will submit and move us to the next page. !
                        */}

                        {locationError && (
                            <p className="text-sm text-red-600 font-medium bg-red-50 p-3 rounded-md">
                                {locationError}
                            </p>
                        )}

                        <div className="flex gap-3">
                            <Button
                                variant="outline"
                                size="lg"
                                className="h-12 px-4"
                                onClick={() => setStep(1)}
                                disabled={isSubmitting}
                            >
                                Back
                            </Button>
                            <Button
                                size="lg"
                                className="w-auto h-12 bg-neutral-900 hover:bg-neutral-800"
                                onClick={handleVerifyLocationAndSubmit}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                ) : (
                                    <MapPin className="w-4 h-4 mr-2" />
                                )}
                                {isSubmitting ? "Verifying..." : "Verify Location & Finish"}
                            </Button>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}