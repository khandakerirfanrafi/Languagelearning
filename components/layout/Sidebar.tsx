"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    BookOpen,
    FileText,
    TrendingUp,
    Settings,
    Target,
} from "lucide-react";

const navigation = [
    {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "My Courses",
        href: "/courses",
        icon: BookOpen,
    },
    {
        name: "Mock Tests",
        href: "/mock-tests",
        icon: FileText,
    },
    {
        name: "Progress",
        href: "/progress",
        icon: TrendingUp,
    },
    {
        name: "Settings",
        href: "/settings",
        icon: Settings,
    },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex h-full w-64 flex-col border-r bg-muted/40">
            {/* Logo */}
            <div className="flex h-16 items-center gap-2 border-b px-6">
                <Target className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold">IELTS Master</span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 p-4">
                {navigation.map((item) => {
                    const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-primary text-primary-foreground"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                        >
                            <item.icon className="h-5 w-5" />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            {/* Upgrade CTA */}
            <div className="border-t p-4">
                <div className="rounded-lg bg-gradient-to-br from-primary/10 to-blue-500/10 p-4">
                    <h3 className="mb-1 font-semibold">Upgrade to Premium</h3>
                    <p className="mb-3 text-xs text-muted-foreground">
                        Unlock all levels and unlimited mock tests
                    </p>
                    <Link href="/upgrade">
                        <button className="w-full rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                            Upgrade Now
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
