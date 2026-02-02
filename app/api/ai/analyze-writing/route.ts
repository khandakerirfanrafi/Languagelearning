import { NextRequest, NextResponse } from "next/server";
import { analyzeWriting } from "@/lib/ai/service";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { essay, prompt, taskType, testId } = await request.json();

        if (!essay || !prompt || !taskType) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        // Analyze the essay using OpenAI
        const feedback = await analyzeWriting(essay, prompt, taskType);

        // Save the test attempt if testId is provided
        if (testId) {
            await supabase.from("test_attempts").insert({
                user_id: user.id,
                test_id: testId,
                answers_json: { essay },
                score: feedback.bandScore,
                band_score: feedback.bandScore,
                ai_feedback: feedback,
            });
        }

        return NextResponse.json({ feedback });
    } catch (error: any) {
        console.error("Error analyzing writing:", error);
        return NextResponse.json(
            { error: error.message || "Failed to analyze writing" },
            { status: 500 }
        );
    }
}
