"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Bell, Crown, LogOut, User } from "lucide-react";

interface Profile {
    full_name: string | null;
    email: string;
    subscription_tier: "free" | "premium";
}

export function Header() {
    const router = useRouter();
    const [profile, setProfile] = useState<Profile | null>(null);
    const [showDropdown, setShowDropdown] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            const supabase = createClient();
            const { data: { user } } = await supabase.auth.getUser();

            if (user) {
                const { data } = await supabase
                    .from("profiles")
                    .select("full_name, email, subscription_tier")
                    .eq("id", user.id)
                    .single();

                if (data) {
                    setProfile(data);
                }
            }
        };

        fetchProfile();
    }, []);

    const handleLogout = async () => {
        const supabase = createClient();
        await supabase.auth.signOut();
        router.push("/");
    };

    return (
        <header className="flex h-16 items-center justify-between border-b bg-background px-6">
            <div className="flex items-center gap-4">
                <h1 className="text-xl font-semibold">Dashboard</h1>
            </div>

            <div className="flex items-center gap-4">
                {/* Upgrade Button for Free Users */}
                {profile?.subscription_tier === "free" && (
                    <Button
                        size="sm"
                        className="gap-2"
                        onClick={() => router.push("/upgrade")}
                    >
                        <Crown className="h-4 w-4" />
                        Upgrade to Premium
                    </Button>
                )}

                {/* Notifications */}
                <button className="relative rounded-full p-2 hover:bg-muted">
                    <Bell className="h-5 w-5" />
                    <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-primary" />
                </button>

                {/* User Menu */}
                <div className="relative">
                    <button
                        onClick={() => setShowDropdown(!showDropdown)}
                        className="flex items-center gap-2 rounded-full p-2 hover:bg-muted"
                    >
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                            <User className="h-4 w-4 text-primary" />
                        </div>
                    </button>

                    {showDropdown && (
                        <div className="absolute right-0 mt-2 w-64 rounded-lg border bg-background p-2 shadow-lg">
                            <div className="border-b px-3 py-2">
                                <p className="font-medium">{profile?.full_name || "User"}</p>
                                <p className="text-sm text-muted-foreground">{profile?.email}</p>
                                <div className="mt-1">
                                    <span
                                        className={cn(
                                            "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                                            profile?.subscription_tier === "premium"
                                                ? "bg-yellow-100 text-yellow-800"
                                                : "bg-gray-100 text-gray-800"
                                        )}
                                    >
                                        {profile?.subscription_tier === "premium" && (
                                            <Crown className="h-3 w-3" />
                                        )}
                                        {profile?.subscription_tier === "premium" ? "Premium" : "Free"}
                                    </span>
                                </div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
                            >
                                <LogOut className="h-4 w-4" />
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
