import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BookOpen, Lock, CheckCircle2 } from "lucide-react";

export default async function CoursesPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Fetch user profile
    const { data: profile } = await supabase
        .from("profiles")
        .select("subscription_tier, current_level")
        .eq("id", user?.id)
        .single();

    // Fetch all courses
    const { data: courses } = await supabase
        .from("courses")
        .select(`
      *,
      lessons (count)
    `)
        .order("level", { ascending: true })
        .order("order_index", { ascending: true });

    const isPremium = profile?.subscription_tier === "premium";

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">My Courses</h1>
                <p className="text-muted-foreground">
                    Structured learning paths to improve your IELTS skills
                </p>
            </div>

            {/* Level Filter */}
            <div className="flex gap-2">
                {[0, 1, 2, 3].map((level) => (
                    <button
                        key={level}
                        className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${profile?.current_level === level
                                ? "border-primary bg-primary text-primary-foreground"
                                : "hover:bg-muted"
                            }`}
                    >
                        Level {level}
                    </button>
                ))}
            </div>

            {/* Courses Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {courses?.map((course: any) => {
                    const isLocked = course.level > 0 && !isPremium;
                    const lessonCount = course.lessons?.[0]?.count || 0;

                    return (
                        <Card
                            key={course.id}
                            className={`relative transition-all ${isLocked
                                    ? "opacity-60"
                                    : "hover:border-primary hover:shadow-lg"
                                }`}
                        >
                            {isLocked && (
                                <div className="absolute right-4 top-4 rounded-full bg-muted p-2">
                                    <Lock className="h-4 w-4" />
                                </div>
                            )}

                            <CardHeader>
                                <div className="mb-2 flex items-center gap-2">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                        <BookOpen className="h-5 w-5 text-primary" />
                                    </div>
                                    <span className="rounded-full bg-muted px-2 py-1 text-xs font-medium">
                                        Level {course.level}
                                    </span>
                                </div>
                                <CardTitle>{course.title}</CardTitle>
                                <CardDescription>{course.description}</CardDescription>
                            </CardHeader>

                            <CardContent>
                                <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
                                    <span className="capitalize">{course.type}</span>
                                    <span>•</span>
                                    <span>{lessonCount} lessons</span>
                                </div>

                                {isLocked ? (
                                    <Link href="/upgrade">
                                        <Button variant="outline" className="w-full">
                                            <Lock className="mr-2 h-4 w-4" />
                                            Upgrade to Unlock
                                        </Button>
                                    </Link>
                                ) : (
                                    <Link href={`/courses/${course.id}`}>
                                        <Button className="w-full">Start Learning</Button>
                                    </Link>
                                )}
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Empty State */}
            {(!courses || courses.length === 0) && (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                        <BookOpen className="mb-4 h-12 w-12 text-muted-foreground" />
                        <p className="mb-2 font-medium">No courses available</p>
                        <p className="text-sm text-muted-foreground">
                            Courses will appear here once they're added by administrators
                        </p>
                    </CardContent>
                </Card>
            )}

            {/* Premium Upsell */}
            {!isPremium && (
                <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-blue-500/5">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-primary" />
                            Unlock All Levels with Premium
                        </CardTitle>
                        <CardDescription>
                            Get access to all courses, unlimited mock tests, and advanced AI feedback
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Link href="/upgrade">
                            <Button size="lg">Upgrade to Premium</Button>
                        </Link>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
