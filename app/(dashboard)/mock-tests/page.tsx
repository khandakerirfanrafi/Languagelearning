import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FileText, Lock, Clock, TrendingUp } from "lucide-react";

const testTypeIcons: Record<string, any> = {
    listening: "🎧",
    reading: "📖",
    writing: "✍️",
    speaking: "🗣️",
};

const difficultyColors: Record<string, string> = {
    beginner: "bg-green-100 text-green-800",
    intermediate: "bg-yellow-100 text-yellow-800",
    advanced: "bg-red-100 text-red-800",
};

export default async function MockTestsPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Fetch user profile
    const { data: profile } = await supabase
        .from("profiles")
        .select("subscription_tier")
        .eq("id", user?.id)
        .single();

    // Fetch all mock tests
    const { data: tests } = await supabase
        .from("mock_tests")
        .select("*")
        .order("type", { ascending: true })
        .order("difficulty", { ascending: true });

    // Fetch user's test attempts count this month
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const { count: monthlyAttempts } = await supabase
        .from("test_attempts")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user?.id)
        .gte("created_at", startOfMonth.toISOString());

    const isPremium = profile?.subscription_tier === "premium";
    const freeTestsRemaining = isPremium ? "Unlimited" : Math.max(0, 3 - (monthlyAttempts || 0));

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Mock Tests</h1>
                    <p className="text-muted-foreground">
                        Practice with full-length IELTS mock tests
                    </p>
                </div>
                <Card className="w-fit">
                    <CardContent className="flex items-center gap-2 p-4">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        <div>
                            <p className="text-sm font-medium">Tests Remaining</p>
                            <p className="text-2xl font-bold">{freeTestsRemaining}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Test Type Tabs */}
            <div className="flex gap-2 overflow-x-auto">
                {["all", "listening", "reading", "writing", "speaking"].map((type) => (
                    <button
                        key={type}
                        className="rounded-lg border px-4 py-2 text-sm font-medium capitalize hover:bg-muted"
                    >
                        {type}
                    </button>
                ))}
            </div>

            {/* Tests Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {tests?.map((test: any) => {
                    const isLocked = test.is_premium && !isPremium;
                    const noTestsLeft = !isPremium && (monthlyAttempts || 0) >= 3;

                    return (
                        <Card
                            key={test.id}
                            className={`relative transition-all ${isLocked || noTestsLeft
                                    ? "opacity-60"
                                    : "hover:border-primary hover:shadow-lg"
                                }`}
                        >
                            {(isLocked || noTestsLeft) && (
                                <div className="absolute right-4 top-4 rounded-full bg-muted p-2">
                                    <Lock className="h-4 w-4" />
                                </div>
                            )}

                            <CardHeader>
                                <div className="mb-2 flex items-center gap-2">
                                    <span className="text-2xl">{testTypeIcons[test.type]}</span>
                                    <span className={`rounded-full px-2 py-1 text-xs font-medium capitalize ${difficultyColors[test.difficulty]}`}>
                                        {test.difficulty}
                                    </span>
                                </div>
                                <CardTitle>{test.title}</CardTitle>
                                <CardDescription className="capitalize">
                                    {test.type} Test
                                </CardDescription>
                            </CardHeader>

                            <CardContent>
                                <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                                    <Clock className="h-4 w-4" />
                                    <span>{test.duration_minutes} minutes</span>
                                </div>

                                {isLocked ? (
                                    <Link href="/upgrade">
                                        <Button variant="outline" className="w-full">
                                            <Lock className="mr-2 h-4 w-4" />
                                            Premium Only
                                        </Button>
                                    </Link>
                                ) : noTestsLeft ? (
                                    <Link href="/upgrade">
                                        <Button variant="outline" className="w-full">
                                            <Lock className="mr-2 h-4 w-4" />
                                            Upgrade for More Tests
                                        </Button>
                                    </Link>
                                ) : (
                                    <Link href={`/mock-tests/${test.id}`}>
                                        <Button className="w-full">Start Test</Button>
                                    </Link>
                                )}
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Empty State */}
            {(!tests || tests.length === 0) && (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                        <FileText className="mb-4 h-12 w-12 text-muted-foreground" />
                        <p className="mb-2 font-medium">No mock tests available</p>
                        <p className="text-sm text-muted-foreground">
                            Mock tests will appear here once they're added
                        </p>
                    </CardContent>
                </Card>
            )}

            {/* Premium Upsell */}
            {!isPremium && (
                <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-blue-500/5">
                    <CardHeader>
                        <CardTitle>Unlimited Mock Tests with Premium</CardTitle>
                        <CardDescription>
                            Take as many practice tests as you need to achieve your target band score
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="mb-4 space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                                <span className="text-primary">✓</span>
                                <span>Unlimited access to all mock tests</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-primary">✓</span>
                                <span>Advanced AI feedback with improvement tracking</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-primary">✓</span>
                                <span>Detailed performance analytics</span>
                            </li>
                        </ul>
                        <Link href="/upgrade">
                            <Button size="lg">Upgrade to Premium</Button>
                        </Link>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
