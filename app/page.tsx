import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
    BookOpen,
    Brain,
    Headphones,
    MessageSquare,
    PenTool,
    Target,
    TrendingUp,
    Zap,
    CheckCircle2,
    Star
} from "lucide-react";

export default function HomePage() {
    return (
        <div className="flex min-h-screen flex-col">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-16 items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Target className="h-6 w-6 text-primary" />
                        <span className="text-xl font-bold">IELTS Master</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href="/login">
                            <Button variant="ghost">Login</Button>
                        </Link>
                        <Link href="/signup">
                            <Button>Get Started</Button>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-20 md:py-32">
                <div className="container relative z-10">
                    <div className="mx-auto max-w-4xl text-center">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm">
                            <Zap className="h-4 w-4 text-yellow-500" />
                            <span>AI-Powered IELTS Preparation</span>
                        </div>
                        <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                            Master Your IELTS Exam with{" "}
                            <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                                AI Precision
                            </span>
                        </h1>
                        <p className="mb-8 text-lg text-muted-foreground md:text-xl">
                            Get personalized feedback, unlimited practice tests, and achieve your target band score faster with our intelligent learning platform.
                        </p>
                        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                            <Link href="/signup">
                                <Button size="lg" className="w-full sm:w-auto">
                                    Start Free Trial
                                </Button>
                            </Link>
                            <Link href="#features">
                                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                                    Explore Features
                                </Button>
                            </Link>
                        </div>
                        <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4 text-green-500" />
                                <span>No credit card required</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4 text-green-500" />
                                <span>Free forever plan</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Decorative gradient orbs */}
                <div className="absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
                <div className="absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
            </section>

            {/* Features Section */}
            <section id="features" className="py-20">
                <div className="container">
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
                            Everything You Need to Succeed
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Comprehensive tools designed to help you achieve your target IELTS band score
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
                            <CardHeader>
                                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                    <Brain className="h-6 w-6 text-primary" />
                                </div>
                                <CardTitle>AI-Powered Feedback</CardTitle>
                                <CardDescription>
                                    Get instant, detailed feedback on your Writing and Speaking with GPT-4o analysis
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
                            <CardHeader>
                                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                    <BookOpen className="h-6 w-6 text-primary" />
                                </div>
                                <CardTitle>Multi-Level Courses</CardTitle>
                                <CardDescription>
                                    Structured learning paths from beginner to advanced with grammar and vocabulary modules
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
                            <CardHeader>
                                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                    <Headphones className="h-6 w-6 text-primary" />
                                </div>
                                <CardTitle>Listening Practice</CardTitle>
                                <CardDescription>
                                    Authentic IELTS listening tests with audio sync and automatic scoring
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
                            <CardHeader>
                                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                    <BookOpen className="h-6 w-6 text-primary" />
                                </div>
                                <CardTitle>Reading Comprehension</CardTitle>
                                <CardDescription>
                                    Split-screen interface with passages and questions for efficient practice
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
                            <CardHeader>
                                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                    <PenTool className="h-6 w-6 text-primary" />
                                </div>
                                <CardTitle>Writing Analysis</CardTitle>
                                <CardDescription>
                                    AI evaluates your essays for grammar, vocabulary, coherence, and task achievement
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
                            <CardHeader>
                                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                    <MessageSquare className="h-6 w-6 text-primary" />
                                </div>
                                <CardTitle>Speaking Evaluation</CardTitle>
                                <CardDescription>
                                    Record your responses and get AI feedback on fluency, pronunciation, and grammar
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
                            <CardHeader>
                                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                    <TrendingUp className="h-6 w-6 text-primary" />
                                </div>
                                <CardTitle>Progress Tracking</CardTitle>
                                <CardDescription>
                                    Visualize your improvement over time with detailed analytics and insights
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
                            <CardHeader>
                                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                    <Target className="h-6 w-6 text-primary" />
                                </div>
                                <CardTitle>Mock Test Engine</CardTitle>
                                <CardDescription>
                                    Full-length practice tests with timer and auto-submit functionality
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-2 transition-all hover:border-primary hover:shadow-lg">
                            <CardHeader>
                                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                    <Zap className="h-6 w-6 text-primary" />
                                </div>
                                <CardTitle>Instant Results</CardTitle>
                                <CardDescription>
                                    Get your band scores and detailed feedback immediately after completing tests
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="bg-muted/50 py-20">
                <div className="container">
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
                            Simple, Transparent Pricing
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Start free, upgrade when you're ready
                        </p>
                    </div>

                    <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
                        {/* Free Plan */}
                        <Card className="border-2">
                            <CardHeader>
                                <CardTitle className="text-2xl">Free</CardTitle>
                                <CardDescription>Perfect for getting started</CardDescription>
                                <div className="mt-4">
                                    <span className="text-4xl font-bold">$0</span>
                                    <span className="text-muted-foreground">/month</span>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-500" />
                                        <span>Access to Level 0 courses</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-500" />
                                        <span>3 mock tests per month</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-500" />
                                        <span>Basic AI feedback</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-500" />
                                        <span>Progress tracking</span>
                                    </li>
                                </ul>
                                <Link href="/signup" className="mt-6 block">
                                    <Button variant="outline" className="w-full">
                                        Get Started Free
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>

                        {/* Premium Plan */}
                        <Card className="relative border-2 border-primary shadow-lg">
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                <div className="flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
                                    <Star className="h-4 w-4" />
                                    <span>Most Popular</span>
                                </div>
                            </div>
                            <CardHeader>
                                <CardTitle className="text-2xl">Premium</CardTitle>
                                <CardDescription>For serious IELTS candidates</CardDescription>
                                <div className="mt-4">
                                    <span className="text-4xl font-bold">$29</span>
                                    <span className="text-muted-foreground">/month</span>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-500" />
                                        <span className="font-medium">All levels (0-3) unlocked</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-500" />
                                        <span className="font-medium">Unlimited mock tests</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-500" />
                                        <span className="font-medium">Advanced AI feedback with improvement tracking</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-500" />
                                        <span className="font-medium">Speaking pronunciation analysis</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-500" />
                                        <span className="font-medium">Priority support</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-500" />
                                        <span className="font-medium">Downloadable study materials</span>
                                    </li>
                                </ul>
                                <Link href="/signup" className="mt-6 block">
                                    <Button className="w-full">
                                        Start Premium Trial
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="container">
                    <div className="mx-auto max-w-3xl rounded-2xl bg-gradient-to-r from-primary to-blue-600 p-8 text-center text-primary-foreground md:p-12">
                        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
                            Ready to Achieve Your Target Band Score?
                        </h2>
                        <p className="mb-8 text-lg opacity-90">
                            Join thousands of students who have improved their IELTS scores with our AI-powered platform
                        </p>
                        <Link href="/signup">
                            <Button size="lg" variant="secondary" className="font-semibold">
                                Start Your Free Trial Today
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t bg-muted/50 py-12">
                <div className="container">
                    <div className="grid gap-8 md:grid-cols-4">
                        <div>
                            <div className="mb-4 flex items-center gap-2">
                                <Target className="h-6 w-6 text-primary" />
                                <span className="text-lg font-bold">IELTS Master</span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                AI-powered IELTS preparation platform for achieving your dream band score.
                            </p>
                        </div>
                        <div>
                            <h3 className="mb-4 font-semibold">Product</h3>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><Link href="#features" className="hover:text-foreground">Features</Link></li>
                                <li><Link href="#pricing" className="hover:text-foreground">Pricing</Link></li>
                                <li><Link href="/courses" className="hover:text-foreground">Courses</Link></li>
                                <li><Link href="/mock-tests" className="hover:text-foreground">Mock Tests</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="mb-4 font-semibold">Company</h3>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><Link href="/about" className="hover:text-foreground">About</Link></li>
                                <li><Link href="/blog" className="hover:text-foreground">Blog</Link></li>
                                <li><Link href="/contact" className="hover:text-foreground">Contact</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="mb-4 font-semibold">Legal</h3>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link></li>
                                <li><Link href="/terms" className="hover:text-foreground">Terms of Service</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
                        <p>&copy; 2024 IELTS Master. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
