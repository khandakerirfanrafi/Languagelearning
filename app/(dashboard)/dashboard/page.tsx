import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
    BookOpen,
    FileText,
    TrendingUp,
    Award,
    Clock,
    Target,
    Zap,
    CheckCircle2,
} from "lucide-react";

export default async function DashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Fetch user profile
    const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user?.id)
        .single();

    // Fetch recent test attempts
    const { data: recentAttempts } = await supabase
        .from("test_attempts")
        .select(`
      *,
      mock_tests (
        title,
        type
      )
    `)
        .eq("user_id", user?.id)
        .order("completed_at", { ascending: false })
        .limit(3);

    // Calculate stats
    const totalAttempts = recentAttempts?.length || 0;
    const averageBandScore = recentAttempts && recentAttempts.length > 0
        ? (recentAttempts.reduce((sum, attempt) => sum + attempt.band_score, 0) / recentAttempts.length).toFixed(1)
        : "N/A";

    return (
        <div className="space-y-6">
            {/* Welcome Section */}
            <div>
                <h1 className="text-3xl font-bold">
                    Welcome back, {profile?.full_name || "Student"}!
                </h1>
                <p className="text-muted-foreground">
                    Continue your IELTS preparation journey
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Current Level</CardTitle>
                        <Target className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Level {profile?.current_level || 0}</div>
                        <p className="text-xs text-muted-foreground">
                            {profile?.current_level === 0 && "Beginner"}
                            {profile?.current_level === 1 && "Elementary"}
                            {profile?.current_level === 2 && "Intermediate"}
                            {profile?.current_level === 3 && "Advanced"}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Tests Taken</CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalAttempts}</div>
                        <p className="text-xs text-muted-foreground">
                            {profile?.subscription_tier === "free" ? "3 free tests/month" : "Unlimited"}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Average Band Score</CardTitle>
                        <Award className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{averageBandScore}</div>
                        <p className="text-xs text-muted-foreground">
                            {typeof averageBandScore === "number" && parseFloat(averageBandScore) >= 7
                                ? "Excellent progress!"
                                : "Keep practicing!"}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Subscription</CardTitle>
                        <Zap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold capitalize">
                            {profile?.subscription_tier || "Free"}
                        </div>
                        {profile?.subscription_tier === "free" && (
                            <Link href="/upgrade">
                                <p className="text-xs text-primary hover:underline">
                                    Upgrade to Premium →
                                </p>
                            </Link>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-2 border-primary/20">
                    <CardHeader>
                        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                            <BookOpen className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle>Continue Learning</CardTitle>
                        <CardDescription>
                            Pick up where you left off with your courses
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Link href="/courses">
                            <Button className="w-full">Browse Courses</Button>
                        </Link>
                    </CardContent>
                </Card>

                <Card className="border-2 border-primary/20">
                    <CardHeader>
                        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                            <FileText className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle>Take a Mock Test</CardTitle>
                        <CardDescription>
                            Practice with full-length IELTS mock tests
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Link href="/mock-tests">
                            <Button className="w-full">Start Test</Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Test Attempts</CardTitle>
                    <CardDescription>Your latest mock test results</CardDescription>
                </CardHeader>
                <CardContent>
                    {recentAttempts && recentAttempts.length > 0 ? (
                        <div className="space-y-4">
                            {recentAttempts.map((attempt: any) => (
                                <div
                                    key={attempt.id}
                                    className="flex items-center justify-between rounded-lg border p-4"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                                            <FileText className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-medium">{attempt.mock_tests?.title}</p>
                                            <p className="text-sm text-muted-foreground capitalize">
                                                {attempt.mock_tests?.type} • {new Date(attempt.completed_at).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-bold">{attempt.band_score}</p>
                                        <p className="text-xs text-muted-foreground">Band Score</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-8 text-center">
                            <Clock className="mb-4 h-12 w-12 text-muted-foreground" />
                            <p className="mb-2 font-medium">No tests taken yet</p>
                            <p className="mb-4 text-sm text-muted-foreground">
                                Start your first mock test to see your results here
                            </p>
                            <Link href="/mock-tests">
                                <Button>Take Your First Test</Button>
                            </Link>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Study Tips */}
            <Card className="bg-gradient-to-br from-primary/5 to-blue-500/5">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                        Study Tips for Success
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                            <span className="text-primary">•</span>
                            <span>Practice consistently - aim for at least 30 minutes daily</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary">•</span>
                            <span>Review AI feedback carefully to understand your mistakes</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary">•</span>
                            <span>Take full-length mock tests weekly to build stamina</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary">•</span>
                            <span>Focus on your weakest areas for maximum improvement</span>
                        </li>
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}
